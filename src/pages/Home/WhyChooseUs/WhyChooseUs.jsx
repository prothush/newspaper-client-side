import { FaCheckCircle, FaClock, FaUsers, FaShieldAlt } from "react-icons/fa";

const WhyChooseUs = () => {
  return (
    <section className="bg-base-200 py-16 px-4 my-10">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-primary mb-4">Why Readers Trust Us</h2>
        <p className="text-base-content text-lg mb-10 max-w-3xl mx-auto">
          We are committed to providing you with accurate, timely, and unbiased news from authentic sources across the country.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-base-100 p-6 rounded-xl shadow hover:shadow-lg transition-all">
            <FaCheckCircle className="text-4xl text-success mb-3 mx-auto" />
            <h3 className="text-xl font-semibold">Verified News</h3>
            <p className="text-sm text-base-content">Only verified, fact-checked news stories are published by top publishers.</p>
          </div>

          <div className="bg-base-100 p-6 rounded-xl shadow hover:shadow-lg transition-all">
            <FaClock className="text-4xl text-warning mb-3 mx-auto" />
            <h3 className="text-xl font-semibold">Real-Time Updates</h3>
            <p className="text-sm text-base-content">We bring you the latest headlines instantly, as events unfold.</p>
          </div>

          <div className="bg-base-100 p-6 rounded-xl shadow hover:shadow-lg transition-all">
            <FaShieldAlt className="text-4xl text-info mb-3 mx-auto" />
            <h3 className="text-xl font-semibold">Reader Privacy</h3>
            <p className="text-sm text-base-content">Your data and reading preferences are safe and never sold or misused.</p>
          </div>

          <div className="bg-base-100 p-6 rounded-xl shadow hover:shadow-lg transition-all">
            <FaUsers className="text-4xl text-secondary mb-3 mx-auto" />
            <h3 className="text-xl font-semibold">Trusted by Thousands</h3>
            <p className="text-sm text-base-content">A growing community of readers rely on us for daily information and analysis.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
