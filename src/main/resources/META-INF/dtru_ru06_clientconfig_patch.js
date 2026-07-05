var Opcodes = Java.type('org.objectweb.asm.Opcodes')

var LEGACY_CONFIG_OWNER = 'net/regions_unexplored/config/RuClientConfig'
var LEGACY_VALUE_OWNER = 'net/regions_unexplored/internal/config/ConfigValue'
var PATCH_CONFIG_OWNER = 'dev/marwitch/dtru_ru06_clientconfig_patch/RuClientConfig'
var PATCH_VALUE_OWNER = 'dev/marwitch/dtru_ru06_clientconfig_patch/ConfigValue'
var LEGACY_VALUE_DESC = 'L' + LEGACY_VALUE_OWNER + ';'
var PATCH_VALUE_DESC = 'L' + PATCH_VALUE_OWNER + ';'

function patchEucalyptusFamily(classNode) {
    for (var methodIndex = 0; methodIndex < classNode.methods.size(); methodIndex++) {
        var methodNode = classNode.methods.get(methodIndex)
        var instructions = methodNode.instructions

        for (var insnIndex = 0; insnIndex < instructions.size(); insnIndex++) {
            var insn = instructions.get(insnIndex)

            if (insn.getOpcode() == Opcodes.GETSTATIC && insn.owner.equals(LEGACY_CONFIG_OWNER)) {
                insn.owner = PATCH_CONFIG_OWNER
                if (insn.desc.equals(LEGACY_VALUE_DESC)) {
                    insn.desc = PATCH_VALUE_DESC
                }
            }

            if (insn.getOpcode() == Opcodes.INVOKEVIRTUAL && insn.owner.equals(LEGACY_VALUE_OWNER) && insn.name.equals('get')) {
                insn.owner = PATCH_VALUE_OWNER
            }
        }
    }

    return classNode
}

function initializeCoreMod() {
    return {
        'dtru_ru06_eucalyptus_config_redirect': {
            'target': {
                'type': 'CLASS',
                'name': 'dtteam.dtru.tree.EucalyptusFamily'
            },
            'transformer': patchEucalyptusFamily
        }
    }
}
