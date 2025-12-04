import LogoIcon from "../../Icons/LogoIcon/LogoIcon";
import MenuIcon from "../../Icons/MenuIcon/MenuIcon";
import { ThemeSwitcher } from "../ThemeSwitcher";

export const Header = () => {
  return (
    <div className="w-full flex justify-center pt-4 px-[1.375rem] sticky top-0 z-50">
      <header
        className={`
          w-full 
          max-w-5xl 
          flex 
          items-center 
          rounded-full 
          justify-between 
          py-1 
          pr-2 
          pl-4
          bg-surface-accent
          dark:bg-surface-accent-dark
          shadow-customUp
          backdrop-blur-sm
          text-white 
        `}
      >
        <a href="/" className="flex items-center gap-2">
          <LogoIcon className="w-2.5rem h-2.5rem text-icon-cyan hover:text-cyan-400 active:text-cyan-400 transition-colors" />
        </a>

        <div className="flex items-center gap-3 sm:gap-4">
          <ThemeSwitcher />

          <button
            className={`
              px-5 py-1.5
              rounded-full
              font-montserrat
              text-[.75rem]
              font-medium
              text-white
              hover:text-icon-cyan
              transition-all
              relative
              shadow-glass
              active:shadow-glassActive
          `}
          >
            Sign in
          </button>

          <button
            className="p-2 rounded-full shadow-glass 
              active:shadow-glassActive text-white 
              hover:text-icon-cyan transition-all"
          >
            <MenuIcon className="w-4 h-4" />
          </button>
        </div>
      </header>
    </div>
  );
};
