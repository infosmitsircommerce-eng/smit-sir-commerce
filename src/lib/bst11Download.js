// Browser-side delivery uses the signed-in student's Supabase session and row-level security.
// No service-role key, public paid PDF URL, or client-side payment approval.
const chapters = new Set([2,3,4,5,6,7,9,10,11]);
export async function decodeBst11Pdf(row) {
  if (!row || typeof row.payload !== 'string' || !row.payload.startsWith('JVBERi0') ||
      !/^[a-f0-9]{64}$/.test(row.sha256 || '')) throw new Error('PDF is unavailable.');
  const bytes = Uint8Array.from(atob(row.payload), c => c.charCodeAt(0));
  if (new TextDecoder().decode(bytes.slice(0,5)) !== '%PDF-') throw new Error('Invalid PDF.');
  const digest = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)),
    b=>b.toString(16).padStart(2,'0')).join('');
  if (digest !== row.sha256) throw new Error('PDF integrity check failed.');
  return new Blob([bytes],{type:'application/pdf'});
}
export async function fetchBst11Pdf(supabase,chapter) {
  if (!chapters.has(chapter)) throw new Error('Invalid paid chapter.');
  const {data,error} = await supabase.from('premium_cbse_11_bst_books')
    .select('payload,sha256').eq('chapter',chapter).single();
  if (error || !data) throw new Error('This PDF is not available to your account. Check your verified order.');
  return decodeBst11Pdf(data);
}
