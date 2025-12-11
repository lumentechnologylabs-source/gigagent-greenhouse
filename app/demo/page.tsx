// app/demo/page.tsx
export default function DemoPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">GigAgent Demo (Beta)</h1>
      <p className="mt-4 text-lg text-gray-600">
        Live demo coming soon. In the meantime, here’s a preview of what GigAgent can do.
      </p>
     <div className="mt-8 space-y-4">
  <div className="border border-gray-200 rounded-lg p-4 shadow-sm">
    <h2 className="text-xl font-semibold">✨ Sample Gig</h2>
    <p className="text-gray-700 mt-2">Email Marketing Specialist — Remote</p>
    <p className="text-gray-500 text-sm mt-1">Pulled from live remote job boards</p>
    <a
      href="#"
      className="inline-block mt-3 text-blue-600 underline"
    >
      View full posting
    </a>
  </div>
</div>

    </div>
  );
}
