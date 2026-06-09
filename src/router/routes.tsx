import { Routes, Route, MemoryRouter } from "react-router-dom";
import FormIdentitas from "../pages/FormIdentitas";
import PrintPage from "../pages/PrintPage";
import type { dataPasien, dataUser } from "../pablikObjek";

type WidgetConfig = {
  dataPasien: dataPasien;
  dataUser: dataUser;
};

type Props = {
  config?: WidgetConfig;
};

function RouterManager({ config }: Props) {
  return (
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<FormIdentitas config={config} />} />
        <Route path="/print" element={<PrintPage config={config} />} />
      </Routes>
    </MemoryRouter>
  );
}

export default RouterManager;
