import styles from './TeamMemberCard.module.css'

export type TeamMember = {
  name: string
  role: string
  bio: string
  image: string
}

export default function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <article className={styles.card}>
      <img src={member.image} alt={`Portrait of ${member.name}`} loading="lazy" className={styles.photo} />
      <div className={styles.text}>
        <h3 className={styles.name}>{member.name}</h3>
        <p className={styles.role}>{member.role}</p>
        <p className={styles.bio}>{member.bio}</p>
      </div>
    </article>
  )
}
