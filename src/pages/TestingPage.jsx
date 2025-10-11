import React, { useState } from 'react';
import logo from '../assets/logos/usapp_logo_medium.png';
import header from '../assets/backgrounds/header-landing.png';
import showcase from '../assets/backgrounds/showcase-landing.png';

const navItems = [
    { label: 'Login as Board User', href: '/login' },
    { label: 'Login as Speech Language Pathologist', href: '/slp/login' },

];

const TestingPage = () => {
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleNav = (href) => {
        window.location.href = href;
    };

    return (
        <>
            <div className='flex flex-col justify-start min-h-screen bg-[#fff6eb]'>
                <header className='relative flex flex-row items-center justify-center h-20 lg:h-25 shadow-2xl border-b-1 border-white object-fill bg-gray-50' role="banner">
                    <img src={header} alt="Header background with abstract shapes" className='w-full h-full object-cover absolute inset-0 z-0' aria-hidden="true" />
                    <img src={logo} alt="USAPP Logo" className='h-12 sm:h-15 lg:h-25 object-contain absolute top-2 left-4 sm:top-1 sm:left-20 z-10' />

                    {/* Dropdown Navigation */}
                    <nav className='absolute right-4 sm:right-5 lg:right-20 z-20' aria-label="Main navigation">
                        <button
                            className='bg-[#a3d7e0] text-black text-base sm:text-md font-bold py-2 usapp-border px-3 sm:px-10 rounded-lg hover:bg-[#3d6786] hover:text-white flex items-center'
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            id="dropdownMenuButton"
                            aria-haspopup="true"
                            aria-expanded={dropdownOpen}
                            aria-controls="dropdownMenu"
                        >
                            LOGIN
                            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="4" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                        {dropdownOpen && (
                            <div
                                onMouseLeave={() => setDropdownOpen(false)}
                                className='absolute right-0 mt-2 w-40 sm:w-80 bg-white rounded-lg shadow-lg border'
                                tabIndex={-1}
                                id="dropdownMenu"
                                role="menu"
                                aria-labelledby="dropdownMenuButton"
                            >
                                {navItems.map((item) => (
                                    <React.Fragment key={item.label}>
                                        <button
                                            className='block w-full text-left px-1 sm:px-4 py-2 text-black hover:bg-[#a3d7e0] hover:text-white text-sm sm:text-base'
                                            onClick={() => handleNav(item.href)}
                                            role="menuitem"
                                        >
                                            {item.label}
                                        </button>
                                        <hr className='border-t border-gray-500 m-0' aria-hidden="true" />
                                    </React.Fragment>
                                ))}
                            </div>
                        )}
                    </nav>
                </header>
                <main className='flex-grow w-full flex flex-col-reverse lg:flex-row p-2 sm:p-5' role="main">
                    <div className="flex flex-col gap-8 w-full mx-auto">
                        <h1 className="text-2xl font-bold text-[#3d6786] text-center">Become a Beta Tester</h1>
                        <p className="text-base text-gray-700 mb-4 text-center">
                            Read the steps and answer the forms for both web and mobile</p>
                        <div className="mb-4 flex flex-col gap-3 lg:flex-row justify-center items-center">
                            <a
                                href="https://drive.google.com/file/d/1rxHoc1DTgPgnsg3hTNXDl5sgrYySFW6W/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-blue-900 text-white font-bold px-4 py-2 rounded hover:bg-[#a3d7e0] hover:text-[#022c52] transition text-sm"
                            >
                                DOWNLOAD USER MANUAL
                            </a>
                            <a
                                href='https://drive.google.com/file/d/1k1ZyVvo8AIWeYEmsoaolNsqp5AwNb2YZ/view?usp=sharing'
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[#0c6e6b] text-white font-bold px-4 py-2 rounded hover:bg-[#a3d7e0] hover:text-[#022c52] transition text-sm"
                            >
                                DOWNLOAD THE APP
                            </a>
                        </div>
                        <div className="flex flex-col lg:flex-row gap-6">
                            {/* Guardian Group */}
                            <div className="bg-white flex-1 rounded-lg shadow p-4 sm:p-6 flex flex-col items-start w-full">
                                <h2 className="text-lg font-semibold text-[#022c52] mb-2">Guardian: Mobile & Web App</h2>
                                <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700 mb-3 pl-2">
                                    <li>Download the mobile app / access the web app.</li>
                                    <li>Create an Account as a Board User on the App or Website</li>
                                    <li>Download the user manual (optional).</li>
                                    <li>Answer the following forms.</li>
                                </ol>
                                <div className='flex-grow'></div>
                                <div className="flex flex-col gap-2 w-full">
                                    <a
                                        href="https://forms.gle/BgbJjEjzhYYdoNvU7"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-[#a3d7e0] text-[#022c52] font-bold px-4 py-2 rounded hover:bg-[#3d6786] hover:text-white transition w-full text-center"
                                    >
                                        Guardian Mobile Form
                                    </a>
                                    <a
                                        href="https://forms.gle/tWhv1ijPqjfs1MaQ6"

                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-[#a3d7e0] text-[#022c52] font-bold px-4 py-2 rounded hover:bg-[#3d6786] hover:text-white transition w-full text-center"
                                    >
                                        Guardian Web Form
                                    </a>
                                </div>
                            </div>
                            {/* RSLP Group */}
                            <div className="bg-white flex-1 rounded-lg shadow p-4 sm:p-6 flex flex-col items-start w-full ">
                                <h2 className="text-lg font-semibold text-[#022c52] mb-2">RSLP: Mobile & Web App</h2>
                                <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700 mb-3 pl-2">
                                    <li >Download the mobile app / access the web app .</li>
                                    <li>Create an Account a Board User on the App or Website</li>
                                    <li>Create an Account as a Speech Language Pathologist on the Website</li>
                                    <li>Download the user manual (optional).</li>
                                    <li>Answer the following forms.</li>
                                </ol>
                                <div className='flex-grow'></div>
                                <div className="flex flex-col gap-2 w-full">
                                    <a
                                        href="https://forms.gle/c4kChAXjVUz5dTCJA"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-[#a3d7e0] text-[#022c52] font-bold px-4 py-2 rounded hover:bg-[#3d6786] hover:text-white transition w-full text-center"
                                    >
                                        RSLP Mobile Form
                                    </a>
                                    <a
                                        href="https://forms.gle/hpBAwX6gKi5jHCqE6"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-[#a3d7e0] text-[#022c52] font-bold px-4 py-2 rounded hover:bg-[#3d6786] hover:text-white transition w-full text-center"
                                    >
                                        RSLP Web Form
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
                <footer className='h-15 bg-gradient-to-tr from-[#022c52] to-[#605254] flex items-center justify-center px-4'>
                    <div className="w-full flex flex-col lg:flex-row justify-between lg:pr-20 items-center text-center py-4 gap-2">
                        <p className="text-white text-sm">
                            &copy; {new Date().getFullYear()} UsApp. All rights reserved.
                        </p>
                        <div className="mt-2 flex flex-row gap-4">
                            <a
                                href="mailto:bitbytes.dev@gmail.com"
                                className="text-white text-xs underline"
                                aria-label="Contact USAPP via email"
                            >
                                Contact Us
                            </a>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
};

export default TestingPage;