interface Props {
  username: string;
  type: 'join' | 'leave';
}

export default function JoinMessage({ username, type }: Props) {
  return (
    <div className="join-message px-4 py-2 text-center">
      <span className="inline-flex items-center gap-2 px-3 py-1 bg-retro-gray/50 rounded-full text-sm">
        {type === 'join' ? (
          <>
            <span className="text-retro-green">▸</span>
            <span className="font-pixel text-xs text-retro-green">
              PLAYER {username.toUpperCase()} HAS ENTERED THE CHANNEL
            </span>
          </>
        ) : (
          <>
            <span className="text-retro-red">◂</span>
            <span className="font-pixel text-xs text-retro-red">
              PLAYER {username.toUpperCase()} HAS LEFT THE CHANNEL
            </span>
          </>
        )}
      </span>
    </div>
  );
}
