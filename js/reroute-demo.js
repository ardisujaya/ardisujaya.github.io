// A small model of an internet provider with two upstream links. Visitors take
// a link down and watch traffic move to the other one.

const REROUTE_DELAY_MS = 1100;
const UPSTREAMS = ["a", "b"];

const MESSAGES = {
  a: "Traffic is flowing through upstream A. Take it down and see what happens.",
  b: "Traffic now leaves through upstream B, and customers stay online. I wrote a Python script that did this kind of rerouting automatically at an internet provider.",
  stalled: "The link carrying traffic just failed. Finding another way out…",
  offline: "Both upstreams are down, so there is no way out. Bring one back.",
};

const chooseRoute = (isUp) => UPSTREAMS.find((name) => isUp[name]) ?? "offline";

export function initRerouteDemo(root) {
  if (!root) return;

  const status = root.querySelector("[data-reroute-status]");
  const controls = root.querySelector("[data-reroute-controls]");
  const isUp = { a: true, b: true };
  let route = "a";
  let rerouteTimer;

  function showRoute(nextRoute) {
    route = nextRoute;
    root.dataset.route = route;
    status.textContent = MESSAGES[route];
  }

  function renderUpstream(name) {
    const label = name.toUpperCase();
    root.querySelectorAll(`[data-link="${name}"]`).forEach((element) => {
      element.classList.toggle("is-down", !isUp[name]);
    });
    controls.querySelector(`[data-toggle="${name}"]`).textContent = isUp[name]
      ? `Take down upstream ${label}`
      : `Bring back upstream ${label}`;
  }

  function toggleUpstream(name) {
    isUp[name] = !isUp[name];
    renderUpstream(name);
    clearTimeout(rerouteTimer);

    const nextRoute = chooseRoute(isUp);
    const activeLinkFailed = isUp[route] === false;
    if (activeLinkFailed && nextRoute !== "offline") {
      showRoute("stalled");
      rerouteTimer = setTimeout(() => showRoute(nextRoute), REROUTE_DELAY_MS);
    } else {
      showRoute(nextRoute);
    }
  }

  root.addEventListener("click", (event) => {
    const target = event.target.closest("[data-toggle]");
    if (target) toggleUpstream(target.dataset.toggle);
  });

  UPSTREAMS.forEach(renderUpstream);
  showRoute(route);
  root.classList.add("is-interactive");
  controls.hidden = false;
}
