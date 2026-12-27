@file:OptIn(ExperimentalJsExport::class)

import kotlin.js.ExperimentalJsExport
import kotlin.js.JsExport
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin

private const val HZ = 120
private const val ROUND = 30 * HZ
private const val START = 2 * HZ
private const val RESET = 87
private const val ZONE = 146.0
private const val SWEET = 40.0
private const val BIRD = 146.0
private const val CENTER = 600.0

/**
 * The simulation is the sole clock. Both devices and the training rival issue
 * one of the same two button edges. Replaying those edges reproduces a round.
 */
@JsExport
class Court(val solo: Boolean, val seed: Int) {
    var tick = 0
        private set
    var timeLeft = ROUND
        private set
    var countdown = START
        private set
    var over = false
        private set
    var left = 0
        private set
    var right = 0
        private set
    var receiver = if (seed % 2 == 0) 0 else 1
        private set
    var x = CENTER
        private set
    var y = 260.0
        private set
    var speed = 690.0
        private set
    var rally = 0
        private set
    var best = 0
        private set
    var bestTick = 0
        private set
    private var serveTick = START
    var bestStart = START
        private set
    var event = "ready"
        private set
    var eventTick = 0
        private set
    var actor = -1
        private set
    var scorer = -1
        private set
    val instantDeath: Boolean get() = timeLeft == 0 && !over
    val distance: Double get() = if (receiver == 0) x - BIRD else 1200.0 - BIRD - x
    val inZone: Boolean get() = countdown == 0 && !over && distance <= ZONE
    val perfectZone: Boolean get() = inZone && distance <= SWEET

    private var origin = CENTER
    private var lift = 118.0
    private var startY = 260.0
    private var state = seed
    private var botWindow = 0.0
    private val locks = IntArray(2)
    private val hits = IntArray(2)
    private val perfects = IntArray(2)
    private val early = IntArray(2)

    init {
        planFlight()
    }

    private fun random(): Int {
        state = (state * 1664525 + 1013904223)
        return state ushr 1
    }

    private fun planFlight() {
        origin = x
        startY = y
        lift = (if (random() % 2 == 0) -1 else 1) * (36.0 + random() % 104)
        // A shorter reaction budget at higher speeds. It can miss outright.
        botWindow = 146.0 - speed * (0.045 + (random() % 191) / 1000.0)
    }

    fun delay(side: Int): Int = max(0, locks[side] - tick)
    fun saves(side: Int): Int = hits[side]
    fun perfect(side: Int): Int = perfects[side]
    fun faults(side: Int): Int = early[side]

    private fun announce(action: String, side: Int) {
        event = action
        actor = side
        eventTick = tick
    }

    // Input during a rival's turn cannot steal a hit or lock your own paddle.
    private fun tap(side: Int) {
        if (over || countdown > 0 || receiver != side || delay(side) != 0) return
        if (!inZone) {
            locks[side] = tick + 38
            early[side]++
            announce("early", side)
            return
        }
        val strike = perfectZone
        if (strike) perfects[side]++
        hits[side]++
        rally++
        if (rally > best) {
            best = rally
            bestTick = tick
            bestStart = serveTick
        }
        speed = min(1510.0, 690.0 + rally * 54 + if (strike) 210 else 0)
        receiver = 1 - side
        announce(if (strike) "perfect" else "save", side)
        planFlight()
    }

    private fun goal() {
        scorer = 1 - receiver
        if (scorer == 0) left++ else right++
        announce("point", scorer)
        if (timeLeft == 0) {
            over = true
            return
        }
        rally = 0
        speed = 690.0
        countdown = RESET
        serveTick = tick + countdown
        receiver = scorer
        x = CENTER
        y = 260.0
        locks.fill(0)
        planFlight()
    }

    // mask 1 = west, 2 = east. Sample before movement, matching the visible frame.
    fun advance(mask: Int) {
        if (over) return
        if (mask and 1 != 0) tap(0)
        if (solo) {
            if (receiver == 1 && inZone && distance <= botWindow) tap(1)
        } else if (mask and 2 != 0) tap(1)
        tick++
        if (countdown > 0) {
            countdown--
            if (countdown == 0) announce("serve", receiver)
        } else {
            x += (if (receiver == 0) -speed else speed) / HZ
            val progress = abs(x - origin) / abs((if (receiver == 0) BIRD else 1200.0 - BIRD) - origin)
            y = 260.0 + (startY - 260.0) * (1.0 - progress) + lift * sin(min(1.0, progress) * 3.141592653589793)
            if (distance < 0.0) goal()
        }
        if (tick > START && timeLeft > 0) {
            timeLeft--
            if (timeLeft == 0 && left != right) over = true
        }
    }
}
