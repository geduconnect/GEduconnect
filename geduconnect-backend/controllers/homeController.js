import pool from "../config/db.js";

/* =========================================================
   HERO - ADMIN
========================================================= */

export const getHeroAdmin = async(req, res) => {
    try {
        const [
            [hero]
        ] = await pool.query(
            "SELECT * FROM home_hero ORDER BY id ASC LIMIT 1"
        );

        if (!hero) {
            return res.json({ images: [] });
        }

        const [images] = await pool.query(
            "SELECT * FROM home_hero_images WHERE hero_id = ? ORDER BY sort_order ASC", [hero.id]
        );

        res.json({...hero, images });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching hero" });
    }
};


export const updateHero = async(req, res) => {
    try {
        const body = req.body || {};

        const title = body.title || "";
        const subtitle = body.subtitle || "";
        const primary_cta_text = body.primary_cta_text || "";
        const primary_cta_link = body.primary_cta_link || "";
        const secondary_cta_text = body.secondary_cta_text || "";
        const secondary_cta_link = body.secondary_cta_link || "";

        // Get existing hero
        const [
            [existingHero]
        ] = await pool.query(
            "SELECT id FROM home_hero ORDER BY id ASC LIMIT 1"
        );

        let heroId;

        if (!existingHero) {
            // Insert first time
            const [insertResult] = await pool.query(
                `INSERT INTO home_hero
        (title, subtitle, primary_cta_text, primary_cta_link,
         secondary_cta_text, secondary_cta_link)
        VALUES (?, ?, ?, ?, ?, ?)`, [
                    title,
                    subtitle,
                    primary_cta_text,
                    primary_cta_link,
                    secondary_cta_text,
                    secondary_cta_link
                ]
            );

            heroId = insertResult.insertId;
        } else {
            heroId = existingHero.id;

            await pool.query(
                `UPDATE home_hero SET
          title = ?,
          subtitle = ?,
          primary_cta_text = ?,
          primary_cta_link = ?,
          secondary_cta_text = ?,
          secondary_cta_link = ?
         WHERE id = ?`, [
                    title,
                    subtitle,
                    primary_cta_text,
                    primary_cta_link,
                    secondary_cta_text,
                    secondary_cta_link,
                    heroId
                ]
            );
        }

        /* ===== IMAGE HANDLING ===== */

        if (req.files && req.files.length > 0) {
            await pool.query(
                "DELETE FROM home_hero_images WHERE hero_id = ?", [heroId]
            );

            const insertValues = req.files.map((file, index) => [
                heroId,
                `/uploads/hero/${file.filename}`,
                index + 1
            ]);

            await pool.query(
                "INSERT INTO home_hero_images (hero_id, image_url, sort_order) VALUES ?", [insertValues]
            );
        }

        res.json({ message: "Hero updated successfully" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error updating Hero" });
    }
};


/* =========================================================
   ABOUT - ADMIN
========================================================= */
/* =========================================================
   ABOUT - ADMIN
========================================================= */

export const getAboutAdmin = async(req, res) => {
    try {
        const [
            [row]
        ] = await pool.query(
            "SELECT * FROM home_about ORDER BY id ASC LIMIT 1"
        );

        res.json(row || {});
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching About" });
    }
};

export const updateAbout = async(req, res) => {
    try {
        const body = req.body || {};

        const heading = body.heading || "";
        const subheading = body.subheading || "";
        const paragraph1 = body.paragraph1 || "";
        const founder_message = body.founder_message || "";
        const founder_name = body.founder_name || "";
        const mission = body.mission || "";
        const vision = body.vision || "";
        const is_active =
            body.is_active !== undefined ? Number(body.is_active) : 1;

        const [
            [existing]
        ] = await pool.query(
            "SELECT id FROM home_about ORDER BY id ASC LIMIT 1"
        );

        let aboutId;

        /* ================= INSERT ================= */
        if (!existing) {
            const [insertResult] = await pool.query(
                `INSERT INTO home_about
        (heading, subheading, paragraph1,
         founder_message, founder_name,
         mission, vision,
         is_active)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [
                    heading,
                    subheading,
                    paragraph1,
                    founder_message,
                    founder_name,
                    mission,
                    vision,
                    is_active,
                ]
            );

            aboutId = insertResult.insertId;
        } else {
            aboutId = existing.id;

            let updateFields = `
        heading = ?,
        subheading = ?,
        paragraph1 = ?,
        founder_message = ?,
        founder_name = ?,
        mission = ?,
        vision = ?,
        is_active = ?
      `;

            let values = [
                heading,
                subheading,
                paragraph1,
                founder_message,
                founder_name,
                mission,
                vision,
                is_active,
            ];

            if (req.files && req.files.image && req.files.image[0]) {
                updateFields += `, image_url = ?`;
                values.push(`/uploads/about/${req.files.image[0].filename}`);
            }

            if (req.files && req.files.founder_image && req.files.founder_image[0]) {
                updateFields += `, founder_image_url = ?`;
                values.push(`/uploads/about/${req.files.founder_image[0].filename}`);
            }
            if (req.files && req.files.home_image && req.files.home_image[0]) {
                updateFields += `, home_image_url = ?`;
                values.push(`/uploads/about/${req.files.home_image[0].filename}`);
            }

            values.push(aboutId);

            await pool.query(
                `UPDATE home_about SET ${updateFields} WHERE id = ?`,
                values
            );
        }

        res.json({ message: "About updated successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error updating About" });
    }
};


/* =========================================================
   PUBLIC
========================================================= */

export const getHomePublic = async(req, res) => {
    try {
        const [
            [hero]
        ] = await pool.query(
            "SELECT * FROM home_hero ORDER BY id ASC LIMIT 1"
        );

        let heroImages = [];

        if (hero) {
            const [rows] = await pool.query(
                "SELECT image_url FROM home_hero_images WHERE hero_id = ? ORDER BY sort_order ASC", [hero.id]
            );
            heroImages = rows;
        }

        const [
            [about]
        ] = await pool.query(
            "SELECT * FROM home_about WHERE is_active = 1 ORDER BY id ASC LIMIT 1"
        );

        res.json({
            hero: hero ? {...hero, images: heroImages } : null,
            about: about || null
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching home data" });
    }
};