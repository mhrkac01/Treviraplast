export default function GoogleMap() {
  return (
    <div className="w-full h-[600px] overflow-hidden rounded-2xl">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.4426056917487!2d17.337502076629008!3d43.46968096428092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134b26e2f8a2bd79%3A0x553aa97897c82ed4!2sFra%20Filipa%20%C4%8Cuturi%C4%87a%206%2C%20Rastova%C4%8Da%2088240%2C%20Bosnia%20and%20Herzegovina!5e1!3m2!1sen!2shr!4v1797105511768!5m2!1sen!2shr"
        className="w-full h-full border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}