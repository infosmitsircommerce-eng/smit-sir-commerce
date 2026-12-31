// Compact website emblem. The full name is printed alongside it.
export default function CommerceMark({size=50}) {
  return <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{flexShrink:0}}>
    <rect x="1" y="1" width="62" height="62" rx="16" fill="#084b40" stroke="#d8b46c" strokeWidth="1.4"/>
    <path d="M46 1h7v19l-3.5-3-3.5 3Z" fill="#ffcf71"/>
    <path d="M40.8 15.3c-4.4-4.5-15.7-5.3-19.2 1.4-3.3 6.4 3 9 10.4 11.4 5.9 2 8.7 4.2 6 7.6-3.5 4.2-13.1 1.5-15.4-4.4l-2.6.7.4 7.4c5.8 4.7 18.1 5.4 22.5-2.1 3.9-6.8-.1-11.2-9.1-14C29 21.7 25 20.5 26.5 17c1.5-3.5 9.5-3.4 12 4l2.5-.4Z" fill="#fffbeb"/>
    <path d="M11.5 40.8c8.2.5 14.6 2.6 20.5 7.7 5.9-5.1 12.3-7.2 20.5-7.7v7.4C44.6 48 38 50 32 54.2c-6-4.2-12.6-6.2-20.5-6Z" fill="#ffce71"/>
    <path d="M32 48.5v5.7" stroke="#084b40" strokeWidth="1.3"/>
  </svg>;
}
