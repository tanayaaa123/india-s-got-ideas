import {PHOTO_URL} from '../images';
// The one real photo on the site. Drop a .jpg/.png/.webp into src/assets/people/ (any name) or set PHOTO_URL in src/images.js.
// With neither, nothing is drawn and the layout falls back to the original.
const files=import.meta.glob('../assets/people/*.{jpg,jpeg,png,webp}',{eager:true,query:'?url',import:'default'});
export const photoSrc=PHOTO_URL||Object.values(files)[0]||null;
export default function Photo({className=''}){
  return photoSrc?<img src={photoSrc} alt="Founders talking through an idea together" loading="lazy" decoding="async" className={`object-cover ${className}`}/>:null;
}
