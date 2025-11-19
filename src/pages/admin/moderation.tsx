import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import toast from 'react-hot-toast';
import clsx from 'clsx';

interface Flag {
  id: string;
  reason: string;
  status: string;
  createdAt: string;
  message: {
    id: string;
    content: string;
    user: { id: string; username: string; displayName?: string };
    channel: { id: string; name: string };
  };
  user: { id: string; username: string; displayName?: string };
}

interface User {
  id: string;
  username: string;
  displayName?: string;
  email: string;
  role: string;
  status: string;
  isMuted: boolean;
  mutedUntil?: string;
  isBanned: boolean;
  bannedUntil?: string;
  banReason?: string;
  createdAt: string;
  lastSeen: string;
  _count: { messages: number };
}

interface WordFilter {
  id: string;
  word: string;
  action: string;
  replacement?: string;
  isActive: boolean;
  createdAt: string;
}

interface Channel {
  id: string;
  name: string;
  description?: string;
  topic?: string;
  isDefault: boolean;
  isArchived: boolean;
  isPrivate: boolean;
  createdAt: string;
  _count: { messages: number; members: number };
}

type Tab = 'flags' | 'users' | 'filters' | 'channels';

export default function Moderation() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState<Tab>('flags');
  const [isLoading, setIsLoading] = useState(true);

  // Data states
  const [flags, setFlags] = useState<Flag[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [wordFilters, setWordFilters] = useState<WordFilter[]>([]);
  const [channels, setChannels] = useState<Channel[]>([]);

  // Modal states
  const [showNewFilter, setShowNewFilter] = useState(false);
  const [showNewChannel, setShowNewChannel] = useState(false);
  const [newFilter, setNewFilter] = useState({ word: '', action: 'block', replacement: '' });
  const [newChannel, setNewChannel] = useState({ name: '', description: '', topic: '', isPrivate: false });

  // Check auth
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      const role = (session?.user as any)?.role;
      if (!['admin', 'moderator'].includes(role)) {
        toast.error('Access denied');
        router.push('/community');
      }
    }
  }, [status, session, router]);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [flagsRes, usersRes, filtersRes, channelsRes] = await Promise.all([
          fetch('/api/admin/flags'),
          fetch('/api/admin/users'),
          fetch('/api/admin/word-filters'),
          fetch('/api/admin/channels'),
        ]);

        setFlags(await flagsRes.json());
        setUsers(await usersRes.json());
        setWordFilters(await filtersRes.json());
        setChannels(await channelsRes.json());
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Failed to load data');
      }
    };

    if (status === 'authenticated') {
      fetchData();
    }
  }, [status]);

  // Flag handlers
  const handleReviewFlag = async (flagId: string, newStatus: string) => {
    const notes = prompt('Add notes (optional):');

    try {
      await fetch('/api/admin/flags', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ flagId, status: newStatus, notes }),
      });

      setFlags(flags.map((f) =>
        f.id === flagId ? { ...f, status: newStatus } : f
      ));
      toast.success('Flag updated');
    } catch (error) {
      toast.error('Failed to update flag');
    }
  };

  // User handlers
  const handleUserAction = async (userId: string, action: string) => {
    let duration: number | undefined;
    let reason: string | undefined;

    if (['mute', 'ban'].includes(action)) {
      const durationStr = prompt('Duration in minutes (leave empty for permanent):');
      duration = durationStr ? parseInt(durationStr) : undefined;

      if (action === 'ban') {
        reason = prompt('Reason for ban:') || undefined;
      }
    }

    try {
      await fetch('/api/admin/users', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, action, duration, reason }),
      });

      // Refresh users
      const res = await fetch('/api/admin/users');
      setUsers(await res.json());
      toast.success(`User ${action} successful`);
    } catch (error) {
      toast.error(`Failed to ${action} user`);
    }
  };

  // Word filter handlers
  const handleCreateFilter = async () => {
    if (!newFilter.word.trim()) {
      toast.error('Word is required');
      return;
    }

    try {
      const res = await fetch('/api/admin/word-filters', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFilter),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message);
      }

      const filter = await res.json();
      setWordFilters([filter, ...wordFilters]);
      setNewFilter({ word: '', action: 'block', replacement: '' });
      setShowNewFilter(false);
      toast.success('Word filter created');
    } catch (error: any) {
      toast.error(error.message || 'Failed to create word filter');
    }
  };

  const handleToggleFilter = async (id: string, isActive: boolean) => {
    try {
      await fetch('/api/admin/word-filters', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isActive: !isActive }),
      });

      setWordFilters(wordFilters.map((f) =>
        f.id === id ? { ...f, isActive: !isActive } : f
      ));
    } catch (error) {
      toast.error('Failed to update filter');
    }
  };

  const handleDeleteFilter = async (id: string) => {
    if (!confirm('Delete this word filter?')) return;

    try {
      await fetch('/api/admin/word-filters', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });

      setWordFilters(wordFilters.filter((f) => f.id !== id));
      toast.success('Word filter deleted');
    } catch (error) {
      toast.error('Failed to delete filter');
    }
  };

  // Channel handlers
  const handleCreateChannel = async () => {
    if (!newChannel.name.trim()) {
      toast.error('Channel name is required');
      return;
    }

    try {
      const res = await fetch('/api/admin/channels', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newChannel),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message);
      }

      const channel = await res.json();
      setChannels([channel, ...channels]);
      setNewChannel({ name: '', description: '', topic: '', isPrivate: false });
      setShowNewChannel(false);
      toast.success('Channel created');
    } catch (error: any) {
      toast.error(error.message || 'Failed to create channel');
    }
  };

  const handleArchiveChannel = async (channelId: string, isArchived: boolean) => {
    try {
      await fetch('/api/admin/channels', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channelId, isArchived: !isArchived }),
      });

      setChannels(channels.map((c) =>
        c.id === channelId ? { ...c, isArchived: !isArchived } : c
      ));
      toast.success(isArchived ? 'Channel unarchived' : 'Channel archived');
    } catch (error) {
      toast.error('Failed to update channel');
    }
  };

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-retro-darker">
        <div className="text-center">
          <h1 className="font-pixel text-xl text-retro-accent mb-4 animate-pulse">
            LOADING...
          </h1>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Moderation | RetroChat</title>
      </Head>

      <div className="min-h-screen bg-retro-darker">
        {/* Header */}
        <header className="bg-retro-dark border-b-2 border-retro-border">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/community" className="text-retro-text-secondary hover:text-retro-text">
                ← Back
              </Link>
              <h1 className="font-pixel text-sm text-retro-accent">
                MODERATION PANEL
              </h1>
            </div>
          </div>
        </header>

        {/* Tabs */}
        <div className="bg-retro-gray border-b-2 border-retro-border">
          <div className="max-w-7xl mx-auto px-4">
            <nav className="flex gap-1">
              {(['flags', 'users', 'filters', 'channels'] as Tab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={clsx(
                    'px-4 py-3 text-sm font-medium capitalize transition-colors',
                    activeTab === tab
                      ? 'text-retro-accent border-b-2 border-retro-accent'
                      : 'text-retro-text-secondary hover:text-retro-text'
                  )}
                >
                  {tab}
                  {tab === 'flags' && flags.filter((f) => f.status === 'pending').length > 0 && (
                    <span className="ml-2 px-1.5 py-0.5 bg-retro-red rounded text-xs">
                      {flags.filter((f) => f.status === 'pending').length}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Flags Tab */}
          {activeTab === 'flags' && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-retro-text">Flagged Messages</h2>

              {flags.length === 0 ? (
                <p className="text-retro-text-secondary">No flagged messages</p>
              ) : (
                <div className="space-y-4">
                  {flags.map((flag) => (
                    <div key={flag.id} className="retro-card">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={clsx(
                              'px-2 py-0.5 rounded text-xs',
                              flag.status === 'pending' ? 'bg-retro-yellow/20 text-retro-yellow' :
                              flag.status === 'reviewed' ? 'bg-retro-green/20 text-retro-green' :
                              'bg-retro-text-secondary/20 text-retro-text-secondary'
                            )}>
                              {flag.status}
                            </span>
                            <span className="text-xs text-retro-text-secondary">
                              in #{flag.message.channel.name}
                            </span>
                          </div>

                          <p className="text-retro-text mb-2">{flag.message.content}</p>

                          <div className="text-xs text-retro-text-secondary">
                            <p>By: @{flag.message.user.username}</p>
                            <p>Flagged by: @{flag.user.username}</p>
                            <p>Reason: {flag.reason}</p>
                            <p>{formatDistanceToNow(new Date(flag.createdAt), { addSuffix: true })}</p>
                          </div>
                        </div>

                        {flag.status === 'pending' && (
                          <div className="flex flex-col gap-2">
                            <button
                              onClick={() => handleReviewFlag(flag.id, 'reviewed')}
                              className="retro-btn text-xs"
                            >
                              Review
                            </button>
                            <button
                              onClick={() => handleReviewFlag(flag.id, 'dismissed')}
                              className="retro-btn text-xs"
                            >
                              Dismiss
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-retro-text">User Management</h2>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-xs text-retro-text-secondary border-b border-retro-border">
                      <th className="pb-2">User</th>
                      <th className="pb-2">Role</th>
                      <th className="pb-2">Status</th>
                      <th className="pb-2">Messages</th>
                      <th className="pb-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-retro-border/50">
                        <td className="py-3">
                          <div>
                            <p className="text-retro-text">{user.displayName || user.username}</p>
                            <p className="text-xs text-retro-text-secondary">@{user.username}</p>
                          </div>
                        </td>
                        <td className="py-3">
                          <span className={clsx(
                            'px-2 py-0.5 rounded text-xs',
                            user.role === 'admin' ? 'bg-retro-purple/20 text-retro-purple' :
                            user.role === 'moderator' ? 'bg-retro-cyan/20 text-retro-cyan' :
                            'bg-retro-gray text-retro-text-secondary'
                          )}>
                            {user.role}
                          </span>
                        </td>
                        <td className="py-3">
                          {user.isBanned ? (
                            <span className="text-retro-red text-xs">Banned</span>
                          ) : user.isMuted ? (
                            <span className="text-retro-yellow text-xs">Muted</span>
                          ) : (
                            <span className="text-retro-green text-xs capitalize">{user.status}</span>
                          )}
                        </td>
                        <td className="py-3 text-retro-text-secondary">
                          {user._count.messages}
                        </td>
                        <td className="py-3">
                          <div className="flex gap-2">
                            {user.isMuted ? (
                              <button
                                onClick={() => handleUserAction(user.id, 'unmute')}
                                className="text-xs text-retro-green hover:underline"
                              >
                                Unmute
                              </button>
                            ) : (
                              <button
                                onClick={() => handleUserAction(user.id, 'mute')}
                                className="text-xs text-retro-yellow hover:underline"
                              >
                                Mute
                              </button>
                            )}
                            {user.isBanned ? (
                              <button
                                onClick={() => handleUserAction(user.id, 'unban')}
                                className="text-xs text-retro-green hover:underline"
                              >
                                Unban
                              </button>
                            ) : (
                              <button
                                onClick={() => handleUserAction(user.id, 'ban')}
                                className="text-xs text-retro-red hover:underline"
                              >
                                Ban
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Filters Tab */}
          {activeTab === 'filters' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-retro-text">Word Filters</h2>
                <button
                  onClick={() => setShowNewFilter(true)}
                  className="retro-btn retro-btn-primary text-xs"
                >
                  Add Filter
                </button>
              </div>

              {showNewFilter && (
                <div className="retro-card">
                  <h3 className="font-semibold text-retro-text mb-4">New Word Filter</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-retro-text-secondary mb-1">Word</label>
                      <input
                        type="text"
                        value={newFilter.word}
                        onChange={(e) => setNewFilter({ ...newFilter, word: e.target.value })}
                        className="retro-input"
                        placeholder="Enter word to filter"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-retro-text-secondary mb-1">Action</label>
                      <select
                        value={newFilter.action}
                        onChange={(e) => setNewFilter({ ...newFilter, action: e.target.value })}
                        className="retro-input"
                      >
                        <option value="block">Block message</option>
                        <option value="warn">Warn user</option>
                        <option value="replace">Replace word</option>
                      </select>
                    </div>
                    {newFilter.action === 'replace' && (
                      <div>
                        <label className="block text-sm text-retro-text-secondary mb-1">Replacement</label>
                        <input
                          type="text"
                          value={newFilter.replacement}
                          onChange={(e) => setNewFilter({ ...newFilter, replacement: e.target.value })}
                          className="retro-input"
                          placeholder="****"
                        />
                      </div>
                    )}
                    <div className="flex gap-2">
                      <button onClick={handleCreateFilter} className="retro-btn retro-btn-primary text-xs">
                        Create
                      </button>
                      <button onClick={() => setShowNewFilter(false)} className="retro-btn text-xs">
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {wordFilters.map((filter) => (
                  <div key={filter.id} className="retro-card flex items-center justify-between">
                    <div>
                      <span className="text-retro-text font-mono">{filter.word}</span>
                      <span className={clsx(
                        'ml-2 px-2 py-0.5 rounded text-xs',
                        filter.action === 'block' ? 'bg-retro-red/20 text-retro-red' :
                        filter.action === 'warn' ? 'bg-retro-yellow/20 text-retro-yellow' :
                        'bg-retro-cyan/20 text-retro-cyan'
                      )}>
                        {filter.action}
                      </span>
                      {filter.replacement && (
                        <span className="ml-2 text-xs text-retro-text-secondary">
                          → {filter.replacement}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleFilter(filter.id, filter.isActive)}
                        className={clsx(
                          'text-xs',
                          filter.isActive ? 'text-retro-green' : 'text-retro-text-secondary'
                        )}
                      >
                        {filter.isActive ? 'Active' : 'Disabled'}
                      </button>
                      <button
                        onClick={() => handleDeleteFilter(filter.id)}
                        className="text-xs text-retro-red hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Channels Tab */}
          {activeTab === 'channels' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-retro-text">Channel Management</h2>
                <button
                  onClick={() => setShowNewChannel(true)}
                  className="retro-btn retro-btn-primary text-xs"
                >
                  Create Channel
                </button>
              </div>

              {showNewChannel && (
                <div className="retro-card">
                  <h3 className="font-semibold text-retro-text mb-4">New Channel</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-retro-text-secondary mb-1">Name</label>
                      <input
                        type="text"
                        value={newChannel.name}
                        onChange={(e) => setNewChannel({ ...newChannel, name: e.target.value })}
                        className="retro-input"
                        placeholder="channel-name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-retro-text-secondary mb-1">Description</label>
                      <input
                        type="text"
                        value={newChannel.description}
                        onChange={(e) => setNewChannel({ ...newChannel, description: e.target.value })}
                        className="retro-input"
                        placeholder="Channel description"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-retro-text-secondary mb-1">Topic</label>
                      <input
                        type="text"
                        value={newChannel.topic}
                        onChange={(e) => setNewChannel({ ...newChannel, topic: e.target.value })}
                        className="retro-input"
                        placeholder="Channel topic"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="isPrivate"
                        checked={newChannel.isPrivate}
                        onChange={(e) => setNewChannel({ ...newChannel, isPrivate: e.target.checked })}
                      />
                      <label htmlFor="isPrivate" className="text-sm text-retro-text-secondary">
                        Private channel
                      </label>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={handleCreateChannel} className="retro-btn retro-btn-primary text-xs">
                        Create
                      </button>
                      <button onClick={() => setShowNewChannel(false)} className="retro-btn text-xs">
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {channels.map((channel) => (
                  <div key={channel.id} className={clsx(
                    'retro-card flex items-center justify-between',
                    channel.isArchived && 'opacity-50'
                  )}>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-retro-text font-semibold">#{channel.name}</span>
                        {channel.isDefault && (
                          <span className="px-1.5 py-0.5 bg-retro-accent/20 text-retro-accent text-xs rounded">
                            Default
                          </span>
                        )}
                        {channel.isPrivate && (
                          <span className="px-1.5 py-0.5 bg-retro-purple/20 text-retro-purple text-xs rounded">
                            Private
                          </span>
                        )}
                        {channel.isArchived && (
                          <span className="px-1.5 py-0.5 bg-retro-text-secondary/20 text-retro-text-secondary text-xs rounded">
                            Archived
                          </span>
                        )}
                      </div>
                      {channel.description && (
                        <p className="text-sm text-retro-text-secondary mt-1">{channel.description}</p>
                      )}
                      <p className="text-xs text-retro-text-secondary mt-1">
                        {channel._count.members} members · {channel._count.messages} messages
                      </p>
                    </div>
                    <button
                      onClick={() => handleArchiveChannel(channel.id, channel.isArchived)}
                      className={clsx(
                        'text-xs hover:underline',
                        channel.isArchived ? 'text-retro-green' : 'text-retro-yellow'
                      )}
                    >
                      {channel.isArchived ? 'Unarchive' : 'Archive'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
