import JsQuestions from "./JsQuestions";
import DebouncedSearchR20 from './DebouncedSearchR20';
import ToggleR4 from './ToggleR4';
import ParentR5 from './ParentR5';
import CounterR1 from './CounterR1';
import CallBackR6 from './CallBackR6';
import LoginR9 from './LoginR9';
import ListR10 from './ListR10';
import FocusInputR18 from './FocusInputR18';
import SearchFilterR2 from './SearchFilterR2';
import FetchAPIR3 from './FetchAPIR3';
import ValidationR7 from './ValidationR7';
import UseToggleR12 from './UseToggleR12';
import UseFetchR13 from './UseFetchR13';
import ModalR15 from './ModalR15';
import { useContext } from "react";
import { ThemeContext } from "./ThemeProviderR14";
import ReactMemoR17 from "./ReactMemoR17";
import TodoR19 from "./TodoR19";
import PaginationR11 from "./PaginationR11";

function App(){

    const {theme, toggleTheme} = useContext(ThemeContext);

    return(
        <>
            <h3>Theme: {theme}</h3>
            <button onClick={toggleTheme}>Toggle Theme</button>
            <JsQuestions />
            <CounterR1 />
            <SearchFilterR2 />
            <FetchAPIR3 />
            <ToggleR4 />
            <ParentR5 />
            <CallBackR6 />
            <ValidationR7 />
            {/* 8. reusable button - added */}
            <LoginR9 />
            <ListR10 />
            <PaginationR11 />
            <UseToggleR12 />
            <UseFetchR13 />
            {/* 14. Theme context - added */}
            <ModalR15 />
            {/* 16. resuable input - added */}
            <ReactMemoR17 />
            <FocusInputR18 />
            <TodoR19 />
            <DebouncedSearchR20 />
        </>
    )
}

export default App;