import React, { createContext, useContext, useState, useEffect } from 'react';

const LiveWorkContext = createContext();

const STORAGE_KEY = 'fsk_current_work_v3';

const initialCurrentWork = {
  title: "Logistics, Waste Management & Smart RVM Fleet (YC301 & SN1)",
  subtitle: "Petro Rabigh, Diriyah & Granada Mall Deployments • Hardware-to-Cloud Telemetry",
  statusTag: "⚡ ACTIVE WASTE MANAGEMENT & LOGISTICS SYSTEMS",
  progressPercent: 92,
  autoSyncProgress: true,
  currentTask: "Managing RVM YC301 & SN1 software configurations, Petro Rabigh & Diriyah consignment deliveries, daily operational updates, and SQL transactional ledgers.",
  milestoneTasks: [
    "Petro Rabigh & Diriyah RVM software configuration, commissioning & delivery",
    "RVM YC301 & SN1 hardware-to-cloud telemetry & daily operational updates",
    "Indexed SQL transactional ledger ensuring 100% zero double-counting",
    "Real-time React operations dashboard & 80% bin fill-level fleet alerts"
  ],
  techStack: ["RVM YC301 & SN1", "Waste Management", "Logistics Tech", "AI (ChatGPT / Claude / Gemini)", "Next.js", "React.js", "Node.js", "SQL / MongoDB"],
  repoUrl: "https://github.com/iamrazzz77",
  liveUrl: "#",
  lastUpdated: new Date().toISOString()
};

const computeDynamicProgress = (tasksCount, commitCount, pushEventCount) => {
  const base = Math.min(82, 66 + tasksCount * 4);
  const activityBoost = Math.min(16, commitCount * 2 + pushEventCount * 2);
  return Math.min(98, base + activityBoost);
};

export const LiveWorkProvider = ({ children }) => {
  const [currentWork, setCurrentWork] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...initialCurrentWork, ...JSON.parse(saved) } : initialCurrentWork;
    } catch {
      return initialCurrentWork;
    }
  });

  const [githubCommits, setGithubCommits] = useState([]);
  const [githubLoading, setGithubLoading] = useState(false);
  const [githubUser, setGithubUser] = useState('iamrazzz77');

  // Fetch real-time public commits from GitHub API
  useEffect(() => {
    fetchGithubEvents();
  }, [githubUser]);

  const fetchGithubEvents = async () => {
    setGithubLoading(true);
    try {
      const res = await fetch(`https://api.github.com/users/${githubUser}/events/public`);
      if (res.ok) {
        const events = await res.json();
        // Filter push events to get actual commit messages
        const pushEvents = events.filter(e => e.type === 'PushEvent');
        
        const formattedCommits = [];
        pushEvents.slice(0, 5).forEach(evt => {
          const repoName = evt.repo.name;
          const date = new Date(evt.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
          evt.payload.commits?.forEach(c => {
            formattedCommits.push({
              id: c.sha || Math.random().toString(),
              message: c.message,
              repo: repoName.split('/')[1] || repoName,
              date: date,
              url: `https://github.com/${repoName}/commit/${c.sha}`
            });
          });
        });

        if (formattedCommits.length > 0) {
          setGithubCommits(formattedCommits.slice(0, 5));
          const latestEventDate = pushEvents[0]?.created_at || new Date().toISOString();
          setCurrentWork(prev => {
            if (prev.autoSyncProgress === false) return prev;
            const nextProgress = computeDynamicProgress(
              (prev.milestoneTasks || []).length,
              formattedCommits.length,
              pushEvents.length
            );
            const updated = {
              ...prev,
              progressPercent: nextProgress,
              lastUpdated: latestEventDate
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            return updated;
          });
        } else {
          setFallbackCommits();
        }
      } else {
        setFallbackCommits();
      }
    } catch (err) {
      setFallbackCommits();
    } finally {
      setGithubLoading(false);
    }
  };

  const setFallbackCommits = () => {
    setGithubCommits([
      {
        id: 'c1',
        message: 'feat: add optical sensor telemetry validation endpoints',
        repo: 'rvm-recycling-platform',
        date: 'Today',
        url: 'https://github.com/iamrazzz77'
      },
      {
        id: 'c2',
        message: 'refactor: optimize SQL transaction queries & bin capacity alerts',
        repo: 'rvm-recycling-platform',
        date: 'Yesterday',
        url: 'https://github.com/iamrazzz77'
      },
      {
        id: 'c3',
        message: 'ui: implement real-time Chart.js deposit metrics dashboard',
        repo: 'fsk_portfolio',
        date: '2 days ago',
        url: 'https://github.com/iamrazzz77'
      }
    ]);
  };

  const updateCurrentWork = (updatedData) => {
    const newData = {
      ...currentWork,
      ...updatedData,
      autoSyncProgress: updatedData.autoSyncProgress ?? false,
      lastUpdated: new Date().toISOString()
    };
    setCurrentWork(newData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));

    // Optional sync to backend API
    fetch('/api/portfolio/current-work', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newData)
    }).catch(() => {});
  };

  return (
    <LiveWorkContext.Provider value={{
      currentWork,
      updateCurrentWork,
      githubCommits,
      githubLoading,
      refreshGithub: fetchGithubEvents
    }}>
      {children}
    </LiveWorkContext.Provider>
  );
};

export const useLiveWork = () => useContext(LiveWorkContext);
