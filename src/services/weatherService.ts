import { AppConstant } from "../appConstant";
import { HttpClient, HttpMethod } from "../httpClient";
import { AlertFeature } from "../models/weather";

export class WeatherService {

    constructor() {

    }
    // Helper function for making NWS API requests
    async makeNWSRequest<T>(url: string): Promise<T | null> {
        const headers = {
            "User-Agent": AppConstant.USER_AGENT,
            Accept: "application/geo+json",
        };
        try {
            const response = await HttpClient.sendAsync(url, HttpMethod.GET, null, { headers });
            return response as T;
        } catch (error) {
            console.error("Error making NWS request:", error);
            return null;
        }
    }

    formatAlert(feature: AlertFeature): string {
        const props = feature.properties;
        return [
            `Event: ${props.event || "Unknown"}`,
            `Area: ${props.areaDesc || "Unknown"}`,
            `Severity: ${props.severity || "Unknown"}`,
            `Status: ${props.status || "Unknown"}`,
            `Headline: ${props.headline || "No headline"}`,
            "---",
        ].join("\n");
    }
}