package com.apod.nasa_apod;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/apod")
@CrossOrigin(origins = "*")
public class ApodController {

    private final ApodService apodService;

    public ApodController(ApodService apodService) {
        this.apodService = apodService;
    }

    // GET today's APOD
    @GetMapping("/today")
    public ApodResponse getToday() {
        return apodService.getApodByDate("");
    }

    // GET APOD by date
    @GetMapping("/{date}")
    public ApodResponse getByDate(@PathVariable String date) {
        return apodService.getApodByDate(date);
    }
}
