import { useNavigate } from "react-router-dom";
import { mainTableContent } from "../../data/data";
import "./indexTable.scss";

const IndexTable = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className="indexTableContainer">
        <table>
          <thead>
            <th>S.No</th>
            <th>Task</th>
            <th>Go to page</th>
          </thead>
          <tbody>
            {mainTableContent.map((item, index) => (
              <tr>
                <td key={index}>{item.id}</td>
                <td>{item.taskName}</td>
                <td>
                  <button type="button" onClick={() => navigate(item.slug)}>
                    Click here
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IndexTable;
