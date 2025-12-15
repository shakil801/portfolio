import { Phone, Mail, MessageCircle, FacebookIcon, 
  GithubIcon, 
  LinkedinIcon  } from "lucide-react";
export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-800 py-16 mt-20">
      <div className="max-w-6xl mx-auto px-4">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>

        <h2 className="text-xl font-semibold text-white">
          Shakil<span className="text-blue-500">Dev</span>
        </h2>

        <p className="mt-2 text-gray-100 leading-loose">
          Building modern web experiences with clean code & passion.
        </p>
        </div>
        <div>

        <div className="flex flex-col justify-center gap-3 mt-4 md:mt-0 text-lg text-white">
          <a href="https://www.facebook.com/md.shakil.khan.257171" target="_blank" className="flex items-center gap-2 hover:text-blue-400 transition">
           <FacebookIcon className="w-5 h-5" /> Facebook</a>
          <a href="https://github.com/shakil801" target="_blank" className="flex items-center gap-2 hover:text-blue-400 transition"> <GithubIcon className="w-5 h-5" /> GitHub</a>
          <a href="https://www.linkedin.com/in/md-shakil-khan-315180293/" target="_blank" className="flex items-center gap-2 hover:text-blue-400 transition"> <LinkedinIcon className="w-5 h-5" />LinkedIn</a>
        </div>
        </div>

          <div className="flex flex-col gap-3 text-white mt-4 md:mt-0">

    <div className="flex items-center gap-3">
      <Phone className="w-5 h-5 text-blue-400" />
      <span>+880 1887335200</span>
    </div>

    <div className="flex items-center gap-3">
      <Mail className="w-5 h-5 text-blue-400" />
      <span>shakilweb16@gmail.com</span>
    </div>

    <div className="flex items-center gap-3">
      <MessageCircle className="w-5 h-5 text-green-400" />
      {/* <a href="https://wa.me/8801783XXXXXX" target="_blank" className="hover:text-green-300">
        WhatsApp
      </a> */}
      <span>+880 1887-335200</span>
    </div>
          </div>
          </div>

        <p className="mt-8 text-gray-50 text-sm text-center">
          © {new Date().getFullYear()} Shakil Dev. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
