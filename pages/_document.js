import React from 'react';
import Document, { Html, Head, Main, NextScript } from 'next/document';
import { generateCssVariables } from '../utils/theme-utils';

class MyDocument extends Document {
  render() {
    const cssVars = generateCssVariables();

    return (
      <Html lang="en" className="theme-compiled dark">
        <Head>
          <style>{`:root{${cssVars}}`}</style>
          <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        </Head>
        <body
          className={`antialiased text-lg bg-gray-900 text-white leading-base`}
        >
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
