import 'material-symbols/outlined.css';

const Header = () => {
    return (
    <header className="flex items-center justify-between whitespace-nowrap px-4 sm:px-10 py-5">
        <div className="flex items-center gap-4 text-white">
            <div className="size-8 text-primary">
                <span class='material-symbols-outlined'>hub</span>
            </div>
            <h2 className="text-white text-2xl font-bold leading-tight tracking-[-0.015em]">Shortly</h2>
        </div>

        <div className="hidden md:flex flex-1 justify-center items-center gap-10">
            <a
            className="text-gray-300 text-sm font-medium leading-normal hover:text-white transition-colors"
            href="#"
            >
            Features
            </a>
        <a
          className="text-gray-300 text-sm font-medium leading-normal hover:text-white transition-colors"
          href="#"
        >
          Pricing
        </a>
        <a
          className="text-gray-300 text-sm font-medium leading-normal hover:text-white transition-colors"
          href="#"
        >
          About
        </a>
      </div>

      <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-2 py-1.5">
        <img
          alt="User avatar"
          className="h-8 w-8 rounded-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDS9oGDe5vovTvtDA3NxfY2HREEYpOa1LxtU1dXn11U60JOY3kOPwS47HrgVu0RhIEbiCmM9rsA3F8GGTeaMAXJR7dZbSSi9o5jk9LOV1ok3jUP48DsCNCd0Xijzuq2_dpvnMyujcqYT6s5VUvHJiWm8XwPuKkfLbarjmtKGd0ZExJQZkObIWnI6QKHyGF71YMuWSTx2Ihu2VAcwcnjxel-GMppK1Em16jWd9zmLeXqF0W_sYF0w6tpkuKrjvrXFi3rVorsYdZH7JQ"
        />
        <div className="flex flex-col items-start pr-2">
          <span className="text-white text-sm font-medium leading-none">
            Alex Morgan
          </span>
          <span className="text-gray-400 text-xs leading-none mt-1">
            alex.m@email.com
          </span>
        </div>
        <button className="flex items-center justify-center rounded-full h-8 w-8 bg-white/10 hover:bg-white/20 text-white transition-colors">
          <span className="material-symbols-outlined text-lg">logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
