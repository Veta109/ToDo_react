import { useContext, useState, } from "react";
import searchIcon from "../assets/img/search.svg";
import backIcon from "../assets/img/back.svg";
import clearIcon from "../assets/img/clear.svg";
import { TodoContext } from "../context/TodoContext";
import { useTranslation } from "react-i18next";
const Navbar = () => {
  const [show, setShow] = useState(true);
  const { search, setSearch } = useContext(TodoContext);
  const {i18n, t} = useTranslation();
  const [language, setLanguage] = useState(i18n.language);
  const closeSearch = () => {
    setSearch("");
    setShow(true);
  };
  const changeLanguage = ()=> {
    let currentLang = language=="ru" ? "en" : "ru";
    setLanguage(currentLang);
    i18n.changeLanguage(currentLang);
  }
  return (
    <header className="header">
      <nav className="header__nav">
        {show ? (
          <>
            <button className="header__nav-lang" onClick={() => changeLanguage()}>
              {language}
            </button>
            <h1 className="header__nav-title">{t("title")}</h1>
            <button className="header__nav-lang" onClick={() => setShow(false)}>
              <img src={searchIcon} alt="" />
            </button>
          </>
        ) : (
          <>
            <button className="header__nav-back" onClick={() => closeSearch()}>
              <img src={backIcon} alt="" />
            </button>
            <input
              type="text"
              placeholder={t("search")+"..."}
              className="header__nav-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="header__nav-clear" onClick={() => setSearch("")}>
              <img src={clearIcon} alt="" />
            </button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
