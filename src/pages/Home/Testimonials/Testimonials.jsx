import { FaCommentDots } from "react-icons/fa";

const Testimonials = () => {
  const feedbacks = [
    {
      name: "Arif Hossain",
      comment: "I love how fast the news updates! Highly recommended.",
      image: "https://i.pravatar.cc/100?img=12"
    },
    {
      name: "Fatema Jahan",
      comment: "Clean design, informative articles, and premium content is worth it!",
      image: "https://i.pravatar.cc/100?img=20"
    },
    {
      name: "Samira Khan",
      comment: "Editor’s picks are always on point. Keeps me ahead of trends.",
      image: "https://i.pravatar.cc/100?img=28"
    }
  ];

  return (
    <section className="py-12 bg-base-200 px-4 my-10">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
          <FaCommentDots className="text-primary text-3xl" />
          What Readers Say
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {feedbacks.map((f, i) => (
            <div key={i} className="p-6 bg-white rounded-lg shadow">
              <img src={f.image} alt={f.name} className="w-16 h-16 rounded-full mx-auto mb-4" />
              <p className="italic text-sm">“{f.comment}”</p>
              <h4 className="mt-3 font-semibold">{f.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
