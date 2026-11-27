import BackLink from "../components/BackLink";
import CodeChronicles from "../components/CodeChronicles";

export default function CodeChroniclesPage() {
  return (
    <main className="pb-10 pt-28">
      <div className="mx-auto max-w-7xl px-6 md:px-16">
        <h1 className="sr-only">Code Chronicles — {`Udbhav N Chandragiri`} on GitHub</h1>
        <BackLink />
      </div>
      <CodeChronicles limit={12} showHeading />
    </main>
  );
}
