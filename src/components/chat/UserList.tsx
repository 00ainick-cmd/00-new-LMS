import clsx from 'clsx';
import { useChatStore } from '@/lib/store';

interface OnlineUser {
  id: string;
  username: string;
  displayName?: string;
  avatar?: string;
  status: string;
}

interface Props {
  users: OnlineUser[];
  onSelectUser: (user: OnlineUser) => void;
}

export default function UserList({ users, onSelectUser }: Props) {
  const { currentUser } = useChatStore();

  // Group users by status
  const onlineUsers = users.filter((u) => u.status === 'online');
  const awayUsers = users.filter((u) => u.status === 'away');
  const busyUsers = users.filter((u) => u.status === 'busy');
  const offlineUsers = users.filter((u) => u.status === 'offline');

  const renderUserGroup = (groupUsers: OnlineUser[], label: string) => {
    if (groupUsers.length === 0) return null;

    return (
      <div className="mb-4">
        <h4 className="px-3 py-1 text-xs text-retro-text-secondary uppercase tracking-wider">
          {label} — {groupUsers.length}
        </h4>
        {groupUsers.map((user) => (
          <button
            key={user.id}
            onClick={() => onSelectUser(user)}
            disabled={user.id === currentUser?.id}
            className={clsx(
              'w-full px-3 py-2 flex items-center gap-3 text-left',
              'transition-colors duration-150',
              user.id === currentUser?.id
                ? 'opacity-50 cursor-not-allowed'
                : 'hover:bg-retro-gray/50'
            )}
          >
            {/* Avatar with status indicator */}
            <div className="relative">
              <div className="w-8 h-8 rounded bg-retro-gray flex items-center justify-center text-sm font-bold">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-full h-full rounded object-cover"
                  />
                ) : (
                  user.username[0].toUpperCase()
                )}
              </div>
              <span
                className={clsx(
                  'absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-retro-dark',
                  {
                    'status-online': user.status === 'online',
                    'status-away': user.status === 'away',
                    'status-busy': user.status === 'busy',
                    'status-offline': user.status === 'offline',
                  }
                )}
              />
            </div>

            {/* Username */}
            <span className="text-sm text-retro-text truncate">
              {user.displayName || user.username}
              {user.id === currentUser?.id && (
                <span className="text-retro-text-secondary"> (you)</span>
              )}
            </span>
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="py-2">
      <div className="px-3 py-2 mb-2">
        <h3 className="font-pixel text-xs text-retro-text-secondary uppercase tracking-wider">
          Players
        </h3>
      </div>

      {renderUserGroup(onlineUsers, 'Online')}
      {renderUserGroup(awayUsers, 'Away')}
      {renderUserGroup(busyUsers, 'Busy')}
      {renderUserGroup(offlineUsers, 'Offline')}

      {users.length === 0 && (
        <p className="px-3 text-sm text-retro-text-secondary">
          No players in lobby
        </p>
      )}
    </div>
  );
}
