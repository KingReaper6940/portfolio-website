import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react"

const featured = [
  { project: "Google Cloud AI", repo: "googleapis/python-aiplatform", number: 7380, title: "Resolve numeric project IDs for standalone AI agents", merged: false },
  { project: "Azure Functions", repo: "Azure/azure-functions-python-library", number: 386, title: "Keep errors from leaking between web requests", merged: false },
  { project: "Google ML Collections", repo: "google/ml_collections", number: 90, title: "Handle circular references in ML configurations", merged: false },
  { project: "petl", repo: "petl-developers/petl", number: 880, title: "Fixed SQL type detection for the smallest 32-bit integer", merged: true },
  { project: "Amazon Ion", repo: "amazon-ion/ion-python", number: 470, title: "Restore benchmark tables on Windows", merged: false },
  { project: "Abseil", repo: "abseil/abseil-py", number: 465, title: "Require separate matches for repeated items in ordered tests", merged: false },
]

const additional = [
  { project: "Google Cloud AI", repo: "googleapis/python-aiplatform", number: 7379, title: "Keep the Gen AI SDK compatible with tracing tools", merged: false },
  { project: "Azure Functions", repo: "Azure/azure-functions-python-library", number: 387, title: "Support multi-day and fractional message lifetimes in Service Bus", merged: false },
  { project: "Google Cloud", repo: "googleapis/google-cloud-python", number: 19556, title: "Make upload timeout tests repeatable", merged: false },
  { project: "Google Cloud", repo: "googleapis/google-cloud-python", number: 19526, title: "Update the BigQuery contributor guides for the shared repository", merged: false },
  { project: "Google Cloud", repo: "googleapis/google-cloud-python", number: 19525, title: "Fix package description formatting for CRC32C and NDB", merged: false },
  { project: "Google etils", repo: "google/etils", number: 856, title: "Keep the missing module’s name when adding import error details", merged: false },
  { project: "Google etils", repo: "google/etils", number: 855, title: "Check dictionary keys before pairing values", merged: false },
  { project: "Azure Functions", repo: "Azure/azure-functions-python-library", number: 385, title: "Preserve the original request path in ASGI apps", merged: false },
  { project: "Azure Functions", repo: "Azure/azure-functions-python-library", number: 384, title: "Pass non-ASCII URL paths to WSGI apps without corrupting them", merged: false },
  { project: "Azure Functions", repo: "Azure/azure-functions-python-library", number: 383, title: "Accept ASGI responses without optional headers or bodies", merged: false },
  { project: "Google ML Collections", repo: "google/ml_collections", number: 89, title: "Match configuration names that contain special characters", merged: false },
  { project: "Abseil", repo: "abseil/abseil-py", number: 463, title: "Explain how log limits apply to each call site", merged: false },
  { project: "Abseil", repo: "abseil/abseil-py", number: 462, title: "Catch missing None values in sequence tests", merged: false },
  { project: "Abseil Docs", repo: "abseil/abseil.github.io", number: 534, title: "Show how to document flags from imported Python modules", merged: false },
  { project: "Google PyGlove", repo: "google/pyglove", number: 454, title: "Distinguish file systems that use the same storage backend", merged: false },
  { project: "Google PyGlove", repo: "google/pyglove", number: 453, title: "Preserve POSIX paths when copying files on Windows", merged: false },
  { project: "Google PyGlove", repo: "google/pyglove", number: 451, title: "Handle paths that continue past a regular file", merged: false },
  { project: "petl", repo: "petl-developers/petl", number: 881, title: "Replaced Python 2 iterator helpers with Python 3 built-ins", merged: true },
  { project: "petl", repo: "petl-developers/petl", number: 878, title: "Removed obsolete Python 2 code from number parsing", merged: true },
]

function PullRequests({ entries }: { entries: typeof featured }) {
  return (
    <ul className="contributions">
      {entries.map(({ project, repo, number, title, merged }) => {
        const Icon = merged ? GitMerge : GitPullRequest
        return (
          <li key={`${repo}/${number}`}>
            <a href={`https://github.com/${repo}/pull/${number}`} target="_blank" rel="noreferrer">
              <span className={merged ? "status merged" : "status"}>
                <Icon size={15} aria-hidden />{merged ? "Merged" : "Open"}
              </span>
              <span className="repo">{project} <span>#{number}</span></span>
              <span className="pr-title">{title}</span>
              <ArrowUpRight size={17} aria-hidden />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export function Contributions() {
  return (
    <section id="open-source" className="section">
      <div className="section-header">
        <h2>Open source</h2>
        <a className="more" href="https://github.com/search?q=author%3AKingReaper6940+is%3Apr+-user%3AKingReaper6940&type=pullrequests" target="_blank" rel="noreferrer">
          View on GitHub <ArrowUpRight size={16} />
        </a>
      </div>
      <PullRequests entries={featured} />
      <details>
        <summary>
          <span className="expand">Show {additional.length} more pull requests</span>
          <span className="collapse-label">Show fewer pull requests</span>
        </summary>
        <PullRequests entries={additional} />
      </details>
    </section>
  )
}
