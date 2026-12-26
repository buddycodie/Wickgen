export default function Map() {
  return (
    <div className="w-full h-full relative overflow-hidden bg-[#f5f5f7]">
      <iframe
        title="WICKGEN (Pvt) — 63/A, Devi Road, Kandy, Sri Lanka"
        src="https://maps.google.com/maps?q=WICKGEN%20(Pvt)%2C%20Kandy%2C%20Sri%20Lanka&t=&z=17&ie=UTF8&iwloc=B&output=embed"
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        className="w-full h-full border-0"
      />
    </div>
  );
}
