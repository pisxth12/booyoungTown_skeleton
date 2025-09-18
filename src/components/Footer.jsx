import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray_config ">
  {/* Footer Top */}
  <div className="p-6 md:p-10 footer-top grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-slateText">
    
    {/* Logo */}
    <div className="logo_footer flex  md:justify-start">
      <img
        src="https://booyoungtown.com/photo/logo/1728361874logo-footer.png"
        className="w-[150px]  object-cover"
        alt="Booyoung Logo"
      />
    </div>

    {/* Contact Us */}
    <div className="contactUs">
      <div className="title-footer flex items-center gap-3 mb-4">
        <h1 className="text-2xl font-bold">Contact Us</h1>
        <span className="h-[5px] flex-1 bg-gray-400"></span>
      </div>
      <div className="content-footer space-y-3 text-sm">
        <div className="flex items-center gap-3">
          <i className="fa-solid fa-book"></i>
          <p>Russian Federation Blvd, Phum Borey Kamakor, Sangkat Tuek Thla, Khan Sen Sok, Phnom Penh</p>
        </div>
        <div className="flex items-center gap-3">
          <i className="fa-solid fa-phone"></i>
          <p>+855 23-955-500</p>
        </div>
        <div className="flex items-center gap-3">
          <i className="fa-solid fa-envelope"></i>
          <p>Booyoungtownmh@gmail.com</p>
        </div>
      </div>
    </div>

    {/* Quick View */}
    <div className="quickView">
      <div className="title-footer flex items-center gap-3 mb-4">
        <h1 className="text-2xl font-bold">Quick View</h1>
        <span className="h-[5px] flex-1 bg-gray-400"></span>
      </div>
      <p>Booyoung Town Mall</p>
    </div>

    {/* More Connection */}
    <div className="moreConnection">
      <div className="title-footer flex items-center gap-3 mb-4">
        <h1 className="text-2xl font-bold">More Connection</h1>
        <span className="h-[5px] flex-1 bg-gray-400"></span>
      </div>
      <div className="app flex flex-col gap-4 items-center md:items-start">
        <div className="app-content flex gap-3">
          <div className="rounded-full w-12 h-12 flex items-center justify-center bg-gray-200">FB</div>
          <div className="rounded-full w-12 h-12 flex items-center justify-center bg-gray-200">Logo</div>
          <div className="rounded-full w-12 h-12 flex items-center justify-center bg-gray-200">TG</div>
          <div className="rounded-full w-12 h-12 flex items-center justify-center bg-gray-200">Talk</div>
        </div>
        <button className="mt-2 px-4 py-2 border rounded hover:bg-gray-300 transition">
          Family Site
        </button>
      </div>
    </div>

  </div>

<div className="hr h-[2px] w-full bg-slate-400"></div>
  {/* Footer Bottom */}
  <div className="p-6 md:p-10 footer-bottom mt-6 text-center text-sm">
    <p>©2024 Booyoung Town. All rights reserved.</p>
  </div>
</footer>

  )
}

export default Footer
