import React from 'react';
import Layout from '@theme-original/DocItem/Layout';
import type {Props} from '@theme/DocItem/Layout';
import PDFDownloadButton from '@site/src/components/PDFDownloadButton';
import styles from './styles.module.css';

export default function DocItemLayoutWrapper(props: Props): JSX.Element {
  return (
    <>
      <div className={styles.pdfButtonContainer}>
        <PDFDownloadButton />
      </div>
      <Layout {...props} />
    </>
  );
}

