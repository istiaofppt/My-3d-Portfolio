const Footer = () => {
  return (
    <footer className='footer font-poppins'>
      <hr className='border-slate-200' />
      <div className='footer-container'>
        <p className='text-slate-500'>
          © {new Date().getFullYear()} <strong>Idris Chtaibi</strong>. All rights reserved.
        </p>
        <div className='flex gap-3 justify-center items-center'>
          <a
            href='https://github.com/idrischtaibi'
            target='_blank'
            rel='noopener noreferrer'
            className='text-slate-500 hover:text-blue-500 transition-colors'
          >
            GitHub
          </a>
          <span className='text-slate-300'>|</span>
          <a
            href='https://linkedin.com/in/idrischtaibi'
            target='_blank'
            rel='noopener noreferrer'
            className='text-slate-500 hover:text-blue-500 transition-colors'
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;