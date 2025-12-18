package com.omnihub.auth.kafka;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

/**
 * Kafka producer for user events.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class UserEventProducer {

    private final KafkaTemplate<String, UserEvent> kafkaTemplate;

    @Value("${kafka.topics.user-events}")
    private String userEventsTopic;

    /**
     * Publish user event to Kafka
     */
    public void publishUserEvent(UserEvent event) {
        try {
            kafkaTemplate.send(userEventsTopic, event.getEventId(), event);
            log.info("Published user event: {} - {}", event.getEventType(), event.getEventId());
        } catch (Exception e) {
            log.error("Failed to publish user event: {}", e.getMessage(), e);
        }
    }
}
