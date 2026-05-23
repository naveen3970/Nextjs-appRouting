

import { NextResponse } from "next/server";

let orders = [];

export async function GET(request) {

  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {

    return NextResponse.json({ orders }, { status: 200 });
  }

  const userOrders = orders.filter((order) => order.userId === userId);

  const sorted = [...userOrders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return NextResponse.json({ orders: sorted }, { status: 200 });
}

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body.userId || !body.items || body.items.length === 0) {
      return NextResponse.json(
        { error: "userId and items are required" },
        { status: 400 }
      );
    }
    const total = body.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const newOrder = {
      id: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId: body.userId,
      items: body.items,
      total: parseFloat(total.toFixed(2)),
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    orders.push(newOrder);

    console.log("New order created:", newOrder.id);
    return NextResponse.json(
      { message: "Order placed successfully", order: newOrder },
      { status: 201 }
    );
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 } 
    );
  }
}