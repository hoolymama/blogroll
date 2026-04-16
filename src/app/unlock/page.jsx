import { Suspense } from "react";
import UnlockForm from "./UnlockForm";

const UnlockPage = () => {
  return (
    <Suspense>
      <UnlockForm />
    </Suspense>
  );
};

export default UnlockPage;
