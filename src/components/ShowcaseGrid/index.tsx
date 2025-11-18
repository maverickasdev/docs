import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import {sortedUsers, Tags, type TagType, type User} from '@site/src/data/users';
import styles from './styles.module.css';

function Tag({label, color}: {label: string; color: string}) {
  return (
    <span className={styles.tag} style={{backgroundColor: `${color}20`, color}}>
      <span
        className={styles.tagDot}
        style={{
          backgroundColor: color,
        }}
      />
      {label}
    </span>
  );
}

function ShowcaseCard({user}: {user: User}) {
  return (
    <li key={user.title} className={clsx('card', styles.showcaseCard)}>
      {user.preview && (
        <div className={styles.cardImage}>
          <img src={user.preview} alt={user.title} />
        </div>
      )}
      <div className={styles.cardBody}>
        <div className={styles.cardHeader}>
          <Heading as="h4" className={styles.cardTitle}>
            <Link href={user.website} className={styles.cardLink}>
              {user.title}
            </Link>
          </Heading>
          {user.source && (
            <Link
              href={user.source}
              className={styles.cardSourceLink}
              target="_blank"
              rel="noreferrer">
              source
            </Link>
          )}
        </div>
        <p className={styles.cardDescription}>{user.description}</p>
        <div className={styles.cardTags}>
          {user.tags.map((tag) => {
            const tagObject = Tags[tag];
            return (
              <Tag key={tag} label={tagObject.label} color={tagObject.color} />
            );
          })}
        </div>
      </div>
    </li>
  );
}

export default function ShowcaseGrid(): ReactNode {
  const favorites = sortedUsers.filter((user) =>
    user.tags.includes('favorite'),
  );

  if (favorites.length === 0) {
    return null;
  }

  return (
    <section className={styles.showcaseSection}>
      <div className="container">
        <div className={styles.showcaseHeader}>
          <Heading as="h2" className={styles.showcaseTitle}>
            <span className={styles.heartIcon}>💖</span>
            Our Demo
          </Heading>
        </div>
        <ul className={styles.showcaseList}>
          {favorites.map((user) => (
            <ShowcaseCard key={user.title} user={user} />
          ))}
        </ul>
      </div>
    </section>
  );
}

