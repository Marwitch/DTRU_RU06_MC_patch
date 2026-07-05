package dev.marwitch.dtru_ru06_clientconfig_patch;

public final class RuClientConfig {
    public static final ConfigValue<Float> EUCALYPTUS_TRANSITION_SIZE = new ConfigValue<>(16.0F);
    public static final ConfigValue<Float> EUCALYPTUS_SATURATION = new ConfigValue<>(0.65F);
    public static final ConfigValue<Float> EUCALYPTUS_BRIGHTNESS = new ConfigValue<>(0.85F);

    private RuClientConfig() {
    }
}
