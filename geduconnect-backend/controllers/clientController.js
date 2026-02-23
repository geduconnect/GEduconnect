import pool from "../config/db.js";

/* =========================================================
   HELPERS (PREVENT NaN + BAD DATA)
========================================================= */

const toInt = (value, defaultValue = 0) => {
    const num = parseInt(value);
    return isNaN(num) ? defaultValue : num;
};

const toBooleanInt = (value, defaultValue = 1) => {
    if (value === "0" || value === 0) return 0;
    if (value === "1" || value === 1) return 1;
    return defaultValue;
};

const safeText = (value) => {
    if (!value || value === "undefined") return "";
    return value;
};

/* =========================================================
   ADMIN - CLIENTS CRUD
========================================================= */

export const getClientsAdmin = async(req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT * FROM clients ORDER BY sort_order ASC"
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching clients" });
    }
};


export const addClient = async(req, res) => {
    try {
        const {
            name,
            description,
            type,
            mode,
            sort_order,
            is_active,
            apply_link
        } = req.body;

        const logo_url = req.file ?
            `/uploads/clients/${req.file.filename}` :
            null;

        await pool.query(
            `INSERT INTO clients
      (name, description, type, mode, logo_url, apply_link, sort_order, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [
                safeText(name),
                safeText(description),
                safeText(type) || "partner",
                safeText(mode) || "online",
                logo_url,
                safeText(apply_link),
                toInt(sort_order, 1),
                toBooleanInt(is_active, 1)
            ]
        );

        res.json({ message: "Client added successfully" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error adding client" });
    }
};
export const updateClient = async(req, res) => {
    try {
        const {
            name,
            description,
            type,
            mode,
            sort_order,
            is_active,
            apply_link
        } = req.body;

        let updateFields = `
      name = ?,
      description = ?,
      type = ?,
      mode = ?,
      apply_link = ?,
      sort_order = ?,
      is_active = ?
    `;

        const values = [
            safeText(name),
            safeText(description),
            safeText(type),
            safeText(mode),
            safeText(apply_link),
            toInt(sort_order, 1),
            toBooleanInt(is_active, 1)
        ];

        if (req.file) {
            updateFields += `, logo_url = ?`;
            values.push(`/uploads/clients/${req.file.filename}`);
        }

        values.push(req.params.id);

        await pool.query(
            `UPDATE clients SET ${updateFields} WHERE id = ?`,
            values
        );

        res.json({ message: "Client updated successfully" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error updating client" });
    }
};


export const deleteClient = async(req, res) => {
    try {
        await pool.query("DELETE FROM clients WHERE id = ?", [
            req.params.id
        ]);

        res.json({ message: "Client deleted successfully" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error deleting client" });
    }
};

/* =========================================================
   PUBLIC - CLIENTS
========================================================= */

export const getClientsPublic = async(req, res) => {
    try {
        const [rows] = await pool.query(
            `SELECT id, name, description, type, mode, logo_url, apply_link, sort_order
       FROM clients
       WHERE is_active = 1
       ORDER BY sort_order ASC`
        );

        res.json(rows);

    } catch (err) {
        console.error("Error fetching public clients:", err);
        res.status(500).json({ message: "Error fetching clients" });
    }
};


/* =========================================================
   ADMIN - CLIENTS PAGE CONTENT
========================================================= */

export const getClientsPageAdmin = async(req, res) => {
    try {
        const [
            [row]
        ] = await pool.query(
            "SELECT * FROM clients_page_content ORDER BY id ASC LIMIT 1"
        );

        res.json(row || {});

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching page content" });
    }
};

export const updateClientsPage = async(req, res) => {
    try {
        const {
            hero_title,
            hero_subtitle,
            section_title,
            section_description,
            is_active
        } = req.body;

        const safeIsActive = toBooleanInt(is_active, 1);

        const [
            [existing]
        ] = await pool.query(
            "SELECT id FROM clients_page_content ORDER BY id ASC LIMIT 1"
        );

        let hero_image_url = null;
        let section_image_url = null;

        if (req.files && req.files.hero_image && req.files.hero_image[0]) {
            hero_image_url =
                `/uploads/clients-page/${req.files.hero_image[0].filename}`;
        }

        if (req.files && req.files.section_image && req.files.section_image[0]) {
            section_image_url =
                `/uploads/clients-page/${req.files.section_image[0].filename}`;
        }

        if (!existing) {
            await pool.query(
                `INSERT INTO clients_page_content
        (hero_title, hero_subtitle, hero_image_url,
         section_title, section_description, section_image_url, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?)`, [
                    safeText(hero_title),
                    safeText(hero_subtitle),
                    hero_image_url,
                    safeText(section_title),
                    safeText(section_description),
                    section_image_url,
                    safeIsActive
                ]
            );
        } else {
            let updateFields = `
        hero_title = ?,
        hero_subtitle = ?,
        section_title = ?,
        section_description = ?,
        is_active = ?
      `;

            const values = [
                safeText(hero_title),
                safeText(hero_subtitle),
                safeText(section_title),
                safeText(section_description),
                safeIsActive
            ];

            if (hero_image_url) {
                updateFields += `, hero_image_url = ?`;
                values.push(hero_image_url);
            }

            if (section_image_url) {
                updateFields += `, section_image_url = ?`;
                values.push(section_image_url);
            }

            values.push(existing.id);

            await pool.query(
                `UPDATE clients_page_content SET ${updateFields} WHERE id = ?`,
                values
            );
        }

        res.json({ message: "Clients page updated successfully" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error updating page" });
    }
};

/* =========================================================
   PUBLIC - CLIENTS PAGE CONTENT
========================================================= */

export const getClientsPagePublic = async(req, res) => {
    try {
        const [
            [row]
        ] = await pool.query(
            "SELECT * FROM clients_page_content WHERE is_active = 1 ORDER BY id ASC LIMIT 1"
        );

        res.json(row || {});

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching page content" });
    }
};