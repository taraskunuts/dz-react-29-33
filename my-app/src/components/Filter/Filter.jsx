import { useDispatch } from "react-redux";

import { setFilter } from "../../redux/filterSlice.js";

import css from "./Filter.module.css";

function Filter() {
  const dispatch = useDispatch();

  return (
    <input
      className={css.input}
      type="text"
      placeholder="Search..."
      onChange={e =>
        dispatch(
          setFilter(e.target.value)
        )
      }
    />
  );
}

export default Filter;