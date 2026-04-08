import { User } from '../interfaces';

export interface UserCardProps {
  user: User;
}

function UserCard({ user }: UserCardProps) {
  return (
    <article className="user-card">
      <h3>{user.fullName}</h3>
      <p>{user.email}</p>
      <p>{user.role}</p>
    </article>
  );
}

export default UserCard;
