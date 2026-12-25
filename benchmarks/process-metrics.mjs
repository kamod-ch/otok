/**
 * Sampled peak RSS for a process tree (Linux /proc). Not an exact OS high-water mark.
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";

export function platformSupportsProcRss() {
  return process.platform === "linux" && existsSync("/proc/self/status");
}

export function readProcessRssKb(pid) {
  try {
    const status = readFileSync(`/proc/${pid}/status`, "utf8");
    const match = /VmRSS:\s+(\d+)/.exec(status);
    return match ? Number(match[1]) : 0;
  } catch (error) {
    // The process may exit between discovering its PID and reading its status.
    if (error && (error.code === "ENOENT" || error.code === "ESRCH")) {
      return 0;
    }
    throw error;
  }
}

export function readProcessVmHwmKb(pid) {
  try {
    const status = readFileSync(`/proc/${pid}/status`, "utf8");
    const match = status.match(/^VmHWM:\s+(\d+)\s+kB$/m);
    return match ? Number(match[1]) : 0;
  } catch (error) {
    // Kindprozess wurde zwischen PID-Ermittlung und Auslesen bereits beendet
    if (error && (error.code === "ENOENT" || error.code === "ESRCH")) {
      return 0;
    }
    throw error;
  }
}

export function collectProcessTreePids(rootPid) {
  const known = new Set([rootPid]);
  let expanded = true;
  while (expanded) {
    expanded = false;
    for (const entry of readdirSync("/proc")) {
      if (!/^\d+$/.test(entry)) continue;
      const pid = Number(entry);
      if (known.has(pid)) continue;
      try {
        const stat = readFileSync(`/proc/${pid}/stat`, "utf8");
        const ppid = Number(stat.split(" ")[3]);
        if (known.has(ppid)) {
          known.add(pid);
          expanded = true;
        }
      } catch {
        // process exited
      }
    }
  }
  return [...known];
}

export function sampleTreeRssKb(rootPid) {
  let rssSum = 0;
  let hwmSum = 0;
  const pids = collectProcessTreePids(rootPid);
  for (const pid of pids) {
    rssSum += readProcessRssKb(pid);
    hwmSum += readProcessVmHwmKb(pid);
  }
  return { rssKb: rssSum, vmHwmKb: hwmSum, pids: pids.length };
}

/**
 * Poll until `shouldStop()` returns true; returns peak sampled tree RSS (KiB).
 */
export async function samplePeakTreeRss(rootPid, { intervalMs = 10, shouldStop }) {
  let peakRssKb = 0;
  while (!shouldStop()) {
    const { rssKb } = sampleTreeRssKb(rootPid);
    peakRssKb = Math.max(peakRssKb, rssKb);
    await delay(intervalMs);
  }
  return {
    peakRssKb,
    method: "sampled-peak-process-tree-rss",
    samplingIntervalMs: intervalMs,
    note: "Sum of VmRSS across tree at sample times; brief spikes may be missed.",
  };
}
