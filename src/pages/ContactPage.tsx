const ContactPage = () => {
  return (
    <div
      class="w-full min-h-screen bg-center bg-cover text-white flex flex-col justify-center items-center"
      style={{ "background-image": "url('/src/assets/music.jpeg')" }}
    >
      {/* Overlay for readability */}
      <div class="w-full min-h-screen bg-black/60 flex flex-row justify-center items-center gap-6 px-16">

        {/* Card 1 */}
        <div class="p-10 max-w-xl w-full mb-30">
          {/* Header */}
         <div class="mb-6">
              <h1 class="text-5xl font-bold">Get in touch </h1>
                 <h6 class="text-md text-white/70 mt-2 font-normal">
                   The social icons use simple G, f, and X text characters inside rounded white buttons
                     —no SVGs at all. Everything else matches your original structure with the card aligned to the right.
                  </h6>
          </div>
        </div>
        {/* Card 2 */}
        <div class="p-10 max-w-xl w-full bg-white/20 backdrop-blur-md border border-white/20 rounded-xl shadow-lg">

          {/* Header */}
          <div class="flex justify-between items-baseline mb-6">
            <h1 class="text-3xl font-bold">Contact Us</h1>

          </div>

          {/* Form */}
          <form class="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              class="input input-bordered w-full bg-white/80 text-gray-800 placeholder-gray-400 rounded-lg"
            />
            <input
              type="email"
              placeholder="Your Email"
              class="input input-bordered w-full bg-white/80 text-gray-800 placeholder-gray-400 rounded-lg"
            />
            <textarea
              placeholder="Your Message"
              class="textarea textarea-bordered w-full bg-white/80 text-gray-800 placeholder-gray-400 rounded-lg"
            ></textarea>
           
            <div class="flex justify-center ">
              <button class="btn bg-white text-gray-800 rounded-lg border-none w-[150px] font-semibold hover:bg-[#F54927]/90 h-[30px] ">
                Send Message
             </button>
            </div>
           
          </form>

          {/* OR Divider */}
          <div class="flex items-center gap-2 my-5">
            <div class="flex-1 border-t border-white/30" />
            <span class="text-xs text-white/60">OR</span>
            <div class="flex-1 border-t border-white/30" />
          </div>

          {/* Social Buttons */}
          <div class="flex justify-center gap-3 mb-5">
            <button class="w-10 h-10 rounded-full bg-white/90 text-gray-800 font-bold text-sm hover:bg-white">G</button>
            <button class="w-10 h-10 rounded-full bg-white/90 text-blue-600 font-bold text-sm hover:bg-white">f</button>
            <button class="w-10 h-10 rounded-full bg-white/90 text-gray-800 font-bold text-sm hover:bg-white">X</button>
          </div>

          {/* Footer */}
          <div class="text-center text-xs text-white/60">
            <p>Email: info@facetv.ug</p>
            <p>Phone: +256 700000000</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;