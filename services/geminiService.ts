import { GoogleGenAI, Type } from "@google/genai";
import { MealPlanResponse, PantryItem } from "../types";

export async function generateDailyMealPlan(
  budget: number,
  portions: number,
  preference: string,
  pantryItems: PantryItem[],
): Promise<MealPlanResponse> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY, vertexai: true });

  const pantrySummary = pantryItems
    .map(
      (item) =>
        `${item.name} (${item.quantity} ${item.unit}, sisa ${item.expiryDaysLeft} hari)`,
    )
    .join("; ");

  const prompt = `Kamu adalah asisten dapur rumah tangga Indonesia yang sangat hemat dan praktis.
Buatkan rencana menu makan 1 hari (Pagi, Siang, Malam) untuk ${portions} orang dengan maksimal budget belanja tambahan Rp${budget.toLocaleString("id-ID")}.
Preferensi khusus: ${preference || "Masakan rumahan Indonesia praktis"}.
Stok bahan yang sudah ada di kulkas/dapur saat ini: ${pantrySummary || "Tidak ada stok"}.

Aturan penting:
1. Prioritaskan bahan yang hampir kedaluwarsa (sisa 1-3 hari) agar tidak mubazir.
2. Untuk bahan yang kurang dan harus dibeli, gunakan takaran belanja warung/tukang sayur Indonesia (contoh: "1 ikat", "1 papan", "1/4 kg", "1 bungkus", "2000an") dan estimasi harga realistis di Indonesia tahun 2026.
3. Pastikan total biaya belanja tambahan tidak melebihi Rp${budget.toLocaleString("id-ID")}.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: {
      role: "user",
      parts: [{ text: prompt }],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          menus: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                time: {
                  type: Type.STRING,
                  description: "Pagi, Siang, atau Malam",
                },
                dishName: {
                  type: Type.STRING,
                  description: "Nama masakan rumahan",
                },
                description: {
                  type: Type.STRING,
                  description: "Cara masak singkat & praktis",
                },
                usedFromPantry: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Bahan dari kulkas yang dipakai",
                },
                estimatedCost: {
                  type: Type.NUMBER,
                  description: "Estimasi biaya porsi ini dalam Rupiah",
                },
              },
              required: [
                "time",
                "dishName",
                "description",
                "usedFromPantry",
                "estimatedCost",
              ],
            },
          },
          shoppingList: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                item: {
                  type: Type.STRING,
                  description: "Nama bahan yang harus dibeli",
                },
                warungUnit: {
                  type: Type.STRING,
                  description: "Takaran warung/pasar, misal 1 papan, 1 ikat",
                },
                estimatedPrice: {
                  type: Type.NUMBER,
                  description: "Harga dalam Rupiah",
                },
              },
              required: ["item", "warungUnit", "estimatedPrice"],
            },
          },
          totalShoppingCost: {
            type: Type.NUMBER,
            description: "Total biaya belanja tambahan",
          },
          savingsTip: {
            type: Type.STRING,
            description: "Tips hemat dapur singkat",
          },
        },
        required: ["menus", "shoppingList", "totalShoppingCost", "savingsTip"],
      },
    },
  });

  const text = response.text?.trim();
  if (!text) {
    throw new Error("Respons AI kosong.");
  }
  return JSON.parse(text) as MealPlanResponse;
}
