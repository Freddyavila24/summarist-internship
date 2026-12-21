export default function SettingsSkeleton() {
  return (
    <main
      className="settings"
      role="status"
      aria-label="Loading account settings"
    >
      <h1 className="settings__title">Settings</h1>

      <div aria-hidden="true">
        <section className="settings__section">
          <div className="skeleton settings__skeleton--heading" />

          <div className="skeleton settings__skeleton--plan" />

          <div className="skeleton settings__skeleton--button" />
        </section>

        <section className="settings__section">
          <div className="skeleton settings__skeleton--heading" />

          <div className="skeleton settings__skeleton--email" />
        </section>
      </div>
    </main>
  );
}