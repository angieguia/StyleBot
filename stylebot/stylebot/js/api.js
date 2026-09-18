async function handleAnalyze() {
  const btn = document.getElementById('analyze-btn');
  if (!btn.classList.contains('active')) return;
  const stylePrompt = document.getElementById('style-prompt').value.trim() || 'casual everyday look';
  btn.textContent = 'Analyzing…'; btn.classList.remove('active');

  const inner = document.getElementById('result-inner');
  inner.innerHTML = `<div class="analyzing-dots"><span></span><span></span><span></span></div><div class="analyzing-text">Reading your vibe…</div>`;
  document.getElementById('app-inner').classList.add('split');
  resizeOcean();

  if (typeof CONFIG === 'undefined' || !CONFIG.GEMINI_API_KEY || CONFIG.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
    inner.innerHTML = `<div style="color:#ff8888;">No Gemini API key configured. Copy js/config.example.js to js/config.js and add your own key. See the README for details.</div>`;
    btn.textContent = 'Analyze Fit'; btn.classList.add('active');
    return;
  }

  function getImagePart(dataUrl) {
    const mimeType = dataUrl.split(';')[0].split(':')[1];
    return { inlineData: { mimeType, data: dataUrl.split(',')[1] } };
  }

  const parts = [{text:`You are StyleBot, an AI fashion stylist. The user wants: "${stylePrompt}".\n\nHere is their entire closet:`}];
  closet.tops.forEach((img,i)=>{parts.push({text:`Top ${i}:`});parts.push(getImagePart(img));});
  closet.bottoms.forEach((img,i)=>{parts.push({text:`Bottom ${i}:`});parts.push(getImagePart(img));});
  closet.shoes.forEach((img,i)=>{parts.push({text:`Shoe ${i}:`});parts.push(getImagePart(img));});
  parts.push({text:`\n\nYOUR TASK: Analyze all combinations for the style "${stylePrompt}". Choose the best combo. Return STRICT JSON only, no markdown:\n{"bestTopIndex":<int>,"bestBottomIndex":<int>,"bestShoeIndex":<int>,"review":"<1-2 plain sentences describing how the pieces work together — no metaphors, no fluff. Example: The navy shirt pairs cleanly with the slim chinos, and the white sneakers keep it casual without trying too hard.>"}`});

  try {
    const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${CONFIG.GEMINI_API_KEY}`, {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({contents:[{parts}], generationConfig:{temperature:0.0,responseMimeType:'application/json'}})
    });
    const rawText = await resp.text();   // read once
    const data = JSON.parse(rawText);    // parse manually
    if (data.error) throw new Error(data.error.message);
    let text = data.candidates[0].content.parts[0].text.replace(/```json/g,'').replace(/```/g,'').trim();
    const result = JSON.parse(text);
    idx.tops = result.bestTopIndex; idx.bottoms = result.bestBottomIndex; idx.shoes = result.bestShoeIndex;
    updateUI('tops'); updateUI('bottoms'); updateUI('shoes');
    inner.innerHTML = `
      <div class="panel-review">${result.review}</div>
      <button class="panel-close" onclick="closeResult()">✕ close</button>`;
  } catch(e) {
    console.error("Analyze error:", e);
    inner.innerHTML = `<div style="color:#ff8888;">${e.message}</div>`;
  } finally {
    btn.textContent = 'Analyze Fit';
  }
}
