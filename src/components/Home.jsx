export default function Home() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Welcome to the Education Website</h1>
      <p className="text-gray-600 mb-6">
        This website lets you explore learn about the  knowledge in a beautiful way.
      </p>
      <img
        src="/learn.jpg"
        alt="Quran"
        className="mx-auto rounded-lg shadow-lg w-78 max-w-md h-30vh"
      />
    </div>
  );
}
