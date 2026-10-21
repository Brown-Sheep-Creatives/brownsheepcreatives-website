export type TeamMember = {
  name: string
  role: string
  bio: string
  image: string
}

export default function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="flex flex-col gap-5 border-2 border-black bg-steel p-6 shadow-hard">
      <img
        src={member.image}
        alt={`Portrait of ${member.name}`}
        className="h-[260px] w-full rounded-[2px] border-2 border-black object-cover"
      />
      <div className="flex flex-col gap-2">
        <h3 className="text-[22px] font-bold uppercase">{member.name}</h3>
        <p className="font-scrawl text-lg text-orange">{member.role}</p>
        <p className="text-sm leading-[1.4] text-muted">{member.bio}</p>
      </div>
    </article>
  )
}
