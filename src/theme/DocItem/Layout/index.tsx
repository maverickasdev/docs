import React from 'react';
import Layout from '@theme-original/DocItem/Layout';
import type {Props} from '@theme/DocItem/Layout';
import {useLocation} from '@docusaurus/router';
import PDFDownloadButton from '@site/src/components/PDFDownloadButton';
import styles from './styles.module.css';

export default function DocItemLayoutWrapper(props: Props): JSX.Element {
  const location = useLocation();
  
  // Ensure props is defined
  if (!props) {
    return <div>Loading...</div>;
  }
  
  // Check if we're in assets-guide (different plugin)
  const isAssetsGuide = location.pathname.startsWith('/assets-guide');
  
  // For assets-guide, provide minimal safe props
  // For main docs, use props as-is
  const safeProps: Props = isAssetsGuide ? {
    ...props,
    // Assets-guide might not have version, so provide a minimal one
    version: props.version || {
      id: 'default',
      label: 'default',
      path: '/assets-guide',
      isLast: true,
      docs: [],
    } as any,
    // Ensure metadata exists
    metadata: props.metadata || {
      id: '',
      title: '',
      description: '',
      permalink: location.pathname,
    } as any,
  } : props;
  
  try {
    return (
      <>
        <div className={styles.pdfButtonContainer}>
          <PDFDownloadButton />
        </div>
        <Layout {...safeProps} />
      </>
    );
  } catch (error) {
    // If there's an error, try rendering without the PDF button
    console.error('Error rendering DocItem Layout:', error);
    return <Layout {...props} />;
  }
}

