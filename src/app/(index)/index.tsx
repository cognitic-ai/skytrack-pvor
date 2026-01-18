import { ScrollView, View, Text, Pressable } from "react-native";
import * as AC from "@bacons/apple-colors";
import { useState } from "react";

type Flight = {
  id: string;
  flightNumber: string;
  airline: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  status: "On Time" | "Delayed" | "Boarding" | "Departed" | "Arrived" | "Cancelled";
  gate?: string;
  terminal?: string;
};

const mockFlights: Flight[] = [
  {
    id: "1",
    flightNumber: "AA 1234",
    airline: "American Airlines",
    origin: "JFK",
    destination: "LAX",
    departureTime: "10:30 AM",
    arrivalTime: "2:15 PM",
    status: "On Time",
    gate: "B22",
    terminal: "4",
  },
  {
    id: "2",
    flightNumber: "UA 5678",
    airline: "United Airlines",
    origin: "SFO",
    destination: "ORD",
    departureTime: "11:45 AM",
    arrivalTime: "5:30 PM",
    status: "Boarding",
    gate: "A15",
    terminal: "3",
  },
  {
    id: "3",
    flightNumber: "DL 9012",
    airline: "Delta Air Lines",
    origin: "ATL",
    destination: "MIA",
    departureTime: "9:00 AM",
    arrivalTime: "11:20 AM",
    status: "Departed",
    gate: "C8",
    terminal: "2",
  },
  {
    id: "4",
    flightNumber: "SW 3456",
    airline: "Southwest Airlines",
    origin: "DEN",
    destination: "PHX",
    departureTime: "1:15 PM",
    arrivalTime: "2:45 PM",
    status: "Delayed",
    gate: "D12",
    terminal: "1",
  },
  {
    id: "5",
    flightNumber: "BA 7890",
    airline: "British Airways",
    origin: "LHR",
    destination: "JFK",
    departureTime: "8:00 PM",
    arrivalTime: "11:30 PM",
    status: "Arrived",
    gate: "E5",
    terminal: "7",
  },
];

function getStatusColor(status: Flight["status"]) {
  switch (status) {
    case "On Time":
    case "Arrived":
      return AC.systemGreen;
    case "Boarding":
      return AC.systemBlue;
    case "Departed":
      return AC.systemPurple;
    case "Delayed":
      return AC.systemOrange;
    case "Cancelled":
      return AC.systemRed;
    default:
      return AC.systemGray;
  }
}

function FlightCard({ flight }: { flight: Flight }) {
  return (
    <View
      style={{
        backgroundColor: AC.secondarySystemGroupedBackground,
        borderRadius: 12,
        borderCurve: "continuous",
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      }}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: AC.label,
              marginBottom: 4,
            }}
            selectable
          >
            {flight.flightNumber}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: AC.secondaryLabel,
            }}
            selectable
          >
            {flight.airline}
          </Text>
        </View>
        <View
          style={{
            backgroundColor: getStatusColor(flight.status),
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 8,
            borderCurve: "continuous",
          }}
        >
          <Text
            style={{
              fontSize: 13,
              fontWeight: "600",
              color: "white",
            }}
            selectable
          >
            {flight.status}
          </Text>
        </View>
      </View>

      <View style={{ gap: 16 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 13, color: AC.secondaryLabel, marginBottom: 4 }} selectable>
              From
            </Text>
            <Text style={{ fontSize: 24, fontWeight: "700", color: AC.label }} selectable>
              {flight.origin}
            </Text>
            <Text style={{ fontSize: 15, color: AC.label, marginTop: 2 }} selectable>
              {flight.departureTime}
            </Text>
          </View>

          <View style={{ alignItems: "center", paddingHorizontal: 8 }}>
            <Text style={{ fontSize: 24, color: AC.tertiaryLabel }}>✈︎</Text>
          </View>

          <View style={{ flex: 1, alignItems: "flex-end" }}>
            <Text style={{ fontSize: 13, color: AC.secondaryLabel, marginBottom: 4 }} selectable>
              To
            </Text>
            <Text style={{ fontSize: 24, fontWeight: "700", color: AC.label }} selectable>
              {flight.destination}
            </Text>
            <Text style={{ fontSize: 15, color: AC.label, marginTop: 2 }} selectable>
              {flight.arrivalTime}
            </Text>
          </View>
        </View>

        {(flight.gate || flight.terminal) && (
          <View
            style={{
              flexDirection: "row",
              gap: 16,
              paddingTop: 12,
              borderTopWidth: 1,
              borderTopColor: AC.separator,
            }}
          >
            {flight.terminal && (
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, color: AC.secondaryLabel, marginBottom: 2 }} selectable>
                  Terminal
                </Text>
                <Text style={{ fontSize: 17, fontWeight: "600", color: AC.label }} selectable>
                  {flight.terminal}
                </Text>
              </View>
            )}
            {flight.gate && (
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, color: AC.secondaryLabel, marginBottom: 2 }} selectable>
                  Gate
                </Text>
                <Text style={{ fontSize: 17, fontWeight: "600", color: AC.label }} selectable>
                  {flight.gate}
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

export default function IndexRoute() {
  const [selectedFilter, setSelectedFilter] = useState<"All" | Flight["status"]>("All");

  const filteredFlights =
    selectedFilter === "All"
      ? mockFlights
      : mockFlights.filter((f) => f.status === selectedFilter);

  const filters: ("All" | Flight["status"])[] = [
    "All",
    "On Time",
    "Boarding",
    "Departed",
    "Delayed",
    "Arrived",
  ];

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{
        flex: 1,
        backgroundColor: AC.systemGroupedBackground,
      }}
    >
      <View style={{ padding: 16 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 16 }}
          contentContainerStyle={{ gap: 8 }}
        >
          {filters.map((filter) => (
            <Pressable
              key={filter}
              onPress={() => setSelectedFilter(filter)}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 20,
                borderCurve: "continuous",
                backgroundColor:
                  selectedFilter === filter ? AC.systemBlue : AC.secondarySystemGroupedBackground,
              }}
            >
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "600",
                  color: selectedFilter === filter ? "white" : AC.label,
                }}
              >
                {filter}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {filteredFlights.length > 0 ? (
          filteredFlights.map((flight) => <FlightCard key={flight.id} flight={flight} />)
        ) : (
          <View style={{ padding: 32, alignItems: "center" }}>
            <Text style={{ fontSize: 17, color: AC.secondaryLabel, textAlign: "center" }}>
              No flights found
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}
