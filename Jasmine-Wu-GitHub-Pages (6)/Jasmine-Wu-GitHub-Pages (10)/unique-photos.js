// Compare small decoded thumbnails so JPEG re-exports can match the original.
async function uniquePortfolioPhotos(items, sourceFor){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=12;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  const sources=new Set();
  const retained=[];
  const signatures=[];
  for(const item of items){
    const source=sourceFor(item);
    if(!source || sources.has(source)) continue;
    sources.add(source);
    let signature;
    if(ctx){
      const image=new Image();
      image.src=source;
      try {
        await image.decode();
        ctx.clearRect(0,0,12,12);
        ctx.drawImage(image,0,0,12,12);
        signature={ratio:image.naturalWidth/image.naturalHeight,pixels:ctx.getImageData(0,0,12,12).data};
      } catch {}
    }
    if(signature && signatures.some(other=>{
      if(Math.abs(other.ratio/signature.ratio-1)>.025) return false;
      let difference=0;
      for(let i=0;i<signature.pixels.length;i++){
        difference+=Math.abs(signature.pixels[i]-other.pixels[i]);
      }
      return difference/signature.pixels.length<5;
    })) continue;
    if(signature) signatures.push(signature);
    retained.push(item);
  }
  return retained;
}
