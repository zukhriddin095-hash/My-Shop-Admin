import React, { Fragment } from "react";

const Footer = () => {
  return (
    <Fragment>
      <footer className="container mx-auto w-full flex flex-col items-center space-y-10 justify-center m-10">
        <nav className="flex justify-around flex-wrap gap-6 text-gray-500 font-medium"></nav>

        <div className="flex justify-center space-x-5"></div>
        <p className="text-center text-gray-700 dark:text-white font-medium">
          &copy; 2026 Company Ltd. All rights reservered.
        </p>
      </footer>
    </Fragment>
  );
};

export default Footer;
