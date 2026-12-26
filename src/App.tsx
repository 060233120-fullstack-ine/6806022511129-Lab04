// App: ขอรายการจาก API แล้วแสดงผล

// import { useEffect, useState } from "react";
// import type { Equipment } from "./types";
import { listAvailable } from "./domain/borrowRules";
import { getItems } from "./api";
import { AddForm } from "./components/AddForm";
import { EquipmentList } from "./components/EquipmentList";
import { useQuery } from "@tanstack/react-query";

//
export default function App() {
  // CP1 ดึงด้วย fetch + useEffect
  //   - state 3 ตัว: items, loading (เริ่มที่ true), error (เริ่มที่ "")
  //   - useEffect เรียก getItems() จาก ./api
  //   - กำลังโหลด: <p>กำลังโหลด...</p>
  //   - ผิดพลาด: <p role="alert">ข้อความ</p>
  //   - สำเร็จ: บรรทัดสรุป "มีอุปกรณ์ 4 รายการ · ว่าง 2" และ <EquipmentList items={items} />
  //     นับที่ว่างด้วย listAvailable(items) จาก ./domain/borrowRules

  // const [items, setItems] = useState<Equipment[]>([]);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState("");

  // useEffect(() => {
  //   let ignore = false;
  //   async function load() {
  //     try {
  //       const data = await getItems();
  //       if (!ignore) setItems(data);
  //     } catch (err) {
  //       if (!ignore && err instanceof Error) setError(err.message);
  //     } finally {
  //       if (!ignore) setLoading(false);
  //     }
  //   }
  //   load();
  //   return () => { ignore = true; };
  // }, []);

  //
  // CP2 เปลี่ยนเป็น useQuery
  //   - ครอบแอปด้วย QueryClientProvider ใน main.tsx ก่อน
  //   - ลบ useEffect และ state 3 ตัว ใช้ useQuery({ queryKey: ["items"], queryFn: getItems })

  const { data: items, isPending, isError, error } = useQuery({ queryKey: ['items'], queryFn: getItems })
  //
  // CP3 ใส่ <AddForm /> เหนือบรรทัดสรุป แล้วเขียน mutation ใน AddForm.tsx และ EquipmentRow.tsx


  return (
    <main>
      <h1>ระบบยืม - คืนอุปกรณ์</h1>
      {isPending && <p>กำลังโหลด...</p>}
      {isError && <p role="alert">{error.message}</p>}
      {items && (
        <>
          <AddForm />
          <p>
            มีอุปกรณ์ {items.length} รายการ · ว่าง {listAvailable(items).length}
          </p>
          <EquipmentList items={items} />
        </>
      )}
    </main>
  );
}







