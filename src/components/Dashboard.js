import React, { useState, useEffect } from "react";
import "./Dashboard.css";

const initialSlots = Array.from({ length: 11 }, (_, i) => ({
  id: String.fromCharCode(65 + i), // A-K
  status: i === 2 || i === 5 ? "reserved" : "empty", // C na F ni reserved
  bookingInfo: null,
}));

const Dashboard = () => {
  const [activeMenu, setActiveMenu] = useState("parkingSlots");
  const [slots, setSlots] = useState(initialSlots);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [disableCancel, setDisableCancel] = useState(false);

  useEffect(() => {
    if (selectedSlot && selectedSlot.status === "booked") {
      const diff = Date.now() - new Date(selectedSlot.bookingInfo.createdAt).getTime();
      const timeout = 3 * 60 * 1000 - diff;
      if (timeout > 0) {
        const timer = setTimeout(() => {
          setDisableCancel(true);
        }, timeout);
        return () => clearTimeout(timer);
      } else {
        setDisableCancel(true);
      }
    }
  }, [selectedSlot]);

  const handleSlotClick = (slot) => {
    setSelectedSlot(slot);
    setDisableCancel(false);
  };

  const cancelBooking = (slotId) => {
    const updated = slots.map((slot) =>
      slot.id === slotId
        ? { ...slot, status: "empty", bookingInfo: null }
        : slot
    );
    setSlots(updated);
    setSelectedSlot(updated.find((s) => s.id === slotId));
  };

  return (
    <div className="dashboard-body">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo"><h2>Smart Parking</h2></div>
        <ul className="menu">
          <li className={activeMenu === "parkingSlots" ? "active" : ""} onClick={() => setActiveMenu("parkingSlots")}>
            <a href="#"><i className="fas fa-parking"></i><span>Parking Slots</span></a>
          </li>
          <li className={activeMenu === "paymentHistory" ? "active" : ""} onClick={() => setActiveMenu("paymentHistory")}>
            <a href="#"><i className="fas fa-history"></i><span>Payment History</span></a>
          </li>
          <li className={activeMenu === "booking" ? "active" : ""} onClick={() => setActiveMenu("booking")}>
            <a href="#"><i className="fas fa-book"></i><span>Booking</span></a>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main--content">
        <div className="header--wrapper">
          <div className="header--title">
            <h2>
              {activeMenu === "parkingSlots" && "Parking Slots"}
              {activeMenu === "paymentHistory" && "Payment History"}
              {activeMenu === "booking" && "Booking"}
            </h2>
          </div>
        </div>

        {/* Parking Slots Tab */}
        {activeMenu === "parkingSlots" && (
          <div className="slots-container">
            {slots.map((slot) => (
              <div
                key={slot.id}
                className="slot-card"
                onClick={() => handleSlotClick(slot)}
                style={{ cursor: "pointer" }}
              >
                <h3>Slot {slot.id}</h3>
                <div className="status-options">
                  <div className={`status-badge ${slot.status}`}>
                    {slot.status.toUpperCase()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Slot Details */}
        {selectedSlot && (
          <div className="slot-details">
            <h3>Details for Slot {selectedSlot.id}</h3>

            {selectedSlot.status === "booked" && selectedSlot.bookingInfo ? (
              <div>
                <p><strong>Name:</strong> {selectedSlot.bookingInfo.name}</p>
                <p><strong>Date:</strong> {selectedSlot.bookingInfo.date}</p>
                <p><strong>Start Time:</strong> {selectedSlot.bookingInfo.startTime}</p>
                <p><strong>End Time:</strong> {selectedSlot.bookingInfo.endTime}</p>
                <p><strong>Vehicle Number:</strong> {selectedSlot.bookingInfo.vehicleNumber}</p>
                <p><strong>Payment:</strong> {selectedSlot.bookingInfo.paymentDone ? "Paid" : "Unpaid"}</p>
                <button onClick={() => cancelBooking(selectedSlot.id)} disabled={disableCancel}>
                  Cancel Booking
                </button>
                {disableCancel && (
                  <p style={{ color: "red" }}>
                    Cancellation not allowed after 3 minutes.
                  </p>
                )}
              </div>
            ) : selectedSlot.status === "empty" ? (
              <div>
                <p>This slot is currently empty.</p>
                <h4>Fill in booking details:</h4>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.target;
                    const name = form.name.value.trim();
                    const vehicleNumber = form.vehicleNumber.value.trim();
                    const date = form.date.value;
                    const startTime = form.startTime.value;
                    const endTime = form.endTime.value;

                    if(!name || !vehicleNumber || !date || !startTime || !endTime){
                      alert("Please fill all fields");
                      return;
                    }

                    const updated = slots.map((slot) =>
                      slot.id === selectedSlot.id
                        ? {
                            ...slot,
                            status: "booked",
                            bookingInfo: {
                              name,
                              vehicleNumber,
                              date,
                              startTime,
                              endTime,
                              createdAt: new Date().toISOString(),
                              paymentDone: true,
                            },
                          }
                        : slot
                    );
                    setSlots(updated);
                    setSelectedSlot(updated.find((s) => s.id === selectedSlot.id));
                    form.reset();
                  }}
                >
                  <label>
                    Full Name:
                    <input type="text" name="name" required />
                  </label>
                  <label>
                    Vehicle Number:
                    <input type="text" name="vehicleNumber" required />
                  </label>
                  <label>
                    Booking Date:
                    <input type="date" name="date" required />
                  </label>
                  <label>
                    Start Time:
                    <input type="time" name="startTime" required />
                  </label>
                  <label>
                    End Time:
                    <input type="time" name="endTime" required />
                  </label>
                  <button type="submit">Book This Slot</button>
                </form>
              </div>
            ) : (
              <p>This slot is reserved.</p>
            )}
          </div>
        )}

        {/* Payment History Tab */}
        {activeMenu === "paymentHistory" && (
          <div>
            <h3>Payment History</h3>
            <p>History ya malipo.</p>
          </div>
        )}

        {/* Booking Tab */}
        {activeMenu === "booking" && (
          <div className="booking-view">
            <h3>📌 Booked Slots</h3>
            <div className="slot-list">
              {slots.filter((slot) => slot.status === "booked").length === 0 && (
                <p>No slots booked.</p>
              )}
              {slots
                .filter((slot) => slot.status === "booked")
                .map((slot) => (
                  <div key={slot.id} className="slot-item">
                    <h4>Slot {slot.id}</h4>
                    <p><strong>Name:</strong> {slot.bookingInfo?.name}</p>
                    <p><strong>Date:</strong> {slot.bookingInfo?.date}</p>
                    <p><strong>Start:</strong> {slot.bookingInfo?.startTime}</p>
                    <p><strong>End:</strong> {slot.bookingInfo?.endTime}</p>
                    <p><strong>Vehicle Number:</strong> {slot.bookingInfo?.vehicleNumber}</p>
                    <p><strong>Payment:</strong> {slot.bookingInfo?.paymentDone ? "Paid" : "Unpaid"}</p>
                  </div>
                ))}
            </div>

            <h3 style={{ marginTop: "30px" }}>📌 Reserved Slots</h3>
            <div className="slot-list">
              {slots.filter((slot) => slot.status === "reserved").length === 0 && (
                <p>No slots reserved.</p>
              )}
              {slots
                .filter((slot) => slot.status === "reserved")
                .map((slot) => (
                  <div key={slot.id} className="slot-item">
                    <h4>Slot {slot.id}</h4>
                    <p>This slot is currently reserved.</p>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
