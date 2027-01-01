// Approved Smit Sir Commerce logo. Adjacent wordmark remains legible at compact sizes.
export default function CommerceMark({size=50}) {
  return <img src="/brand-logo.webp" alt="" aria-hidden="true" width={size} height={size} style={{flexShrink:0,objectFit:'contain',padding:2,background:'#fffaf0',borderRadius:8}}/>;
}
