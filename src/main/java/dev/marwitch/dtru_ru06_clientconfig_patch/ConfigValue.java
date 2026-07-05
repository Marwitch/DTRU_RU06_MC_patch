package dev.marwitch.dtru_ru06_clientconfig_patch;

public final class ConfigValue<T> {
    private final T value;

    public ConfigValue(T value) {
        this.value = value;
    }

    public T get() {
        return this.value;
    }
}
