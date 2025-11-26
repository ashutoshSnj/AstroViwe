package com.apod.nasa_apod;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class ApodService {

    @Value("${nasa.api.key}")
    private String apiKey;

    private final String NASA_URL = "https://api.nasa.gov/planetary/apod";

    private final RestTemplate restTemplate = new RestTemplate();

    @Cacheable(value = "apodCache", key = "#date")
    public ApodResponse getApodByDate(String date) {

        String url = NASA_URL + "?api_key=" + apiKey;

        if (date != null && !date.isEmpty()) {
            url += "&date=" + date;
        }

        ApodResponse response = restTemplate.getForObject(url, ApodResponse.class);

        if (response == null) return null;

        // 🔥 MEDIA HANDLING FIX
        if ("video".equals(response.getMedia_type())) {

            // NASA video = YouTube or Vimeo link
            response.setFinalUrl(response.getUrl()); 

        } else {
            // IMAGE handling: prefer HD image
            if (response.getHdurl() != null) {
                response.setFinalUrl(response.getHdurl());
            } else {
                response.setFinalUrl(response.getUrl());
            }
        }

        return response;
    }
}
