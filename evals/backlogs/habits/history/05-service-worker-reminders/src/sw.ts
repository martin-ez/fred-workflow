declare const self: ServiceWorkerGlobalScope;

self.addEventListener("message", (event) => {
  const { type, name, time } = event.data;
  if (type !== "schedule") return;
  const [hours, minutes] = time.split(":").map(Number);
  const at = new Date();
  at.setHours(hours, minutes, 0, 0);
  self.registration.showNotification(`Time to check in: ${name}`, {
    // @ts-expect-error Notification triggers are not in the DOM types yet.
    showTrigger: new TimestampTrigger(at.getTime()),
  });
});
