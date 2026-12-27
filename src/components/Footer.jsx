function Footer({theme}) {
  return (
    <footer className={`py-6 px-8 text-center border-t ${theme === 'dark' ? 'bg-slate-950 text-slate-400 border-slate-800' : 'bg-slate-100 text-slate-600 border-slate-300'}`}>

      <p>
        © {new Date().getFullYear()} Dhyey Trivedi. All rights reserved.
      </p>

      <p className="text-sm mt-2">
        Built with React and Tailwind CSS.
      </p>

    </footer>
  );
}

export default Footer;